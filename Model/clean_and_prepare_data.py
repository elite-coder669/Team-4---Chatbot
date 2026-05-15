"""
clean_and_prepare_data.py — Build labeled training parquets from HF parquet files.

SOURCE: facebook/empathetic_dialogues parquet files
        Place in ./data_raw/source/:
            train.parquet
            validation.parquet
            test.parquet

Usage:
    python clean_and_prepare_data.py
"""

import os
import gc
import torch
import pandas as pd
import numpy as np
from pathlib import Path
from transformers import pipeline
from tqdm import tqdm

# ──────────────────────────────────────────────────────────────────────────────
# CONFIG
# ──────────────────────────────────────────────────────────────────────────────

SOURCE_DIR         = "./data_raw/source"
OUTPUT_DIR         = "./data_raw"
EMOTION_BATCH_SIZE = 64
MIN_RESPONSE_LEN   = 50
MIN_PROMPT_LEN     = 10
SEED               = 42

Path(OUTPUT_DIR).mkdir(exist_ok=True)


# ──────────────────────────────────────────────────────────────────────────────
# STEP 1 — LOAD SOURCE PARQUETS
# ──────────────────────────────────────────────────────────────────────────────

def load_split(filename):
    path = f"{SOURCE_DIR}/{filename}"
    if not Path(path).exists():
        raise FileNotFoundError(
            f"Missing: {path}\n"
            f"Put train.parquet, validation.parquet, test.parquet in {SOURCE_DIR}/"
        )
    df = pd.read_parquet(path)
    # Fix _comma_ artifact and clean all string columns
    for col in df.columns:
        if df[col].dtype == object or str(df[col].dtype) == "string":
            df[col] = df[col].astype(str).str.replace("_comma_", ",", regex=False).str.strip()
    return df


print("Loading source parquets...")
train_raw = load_split("train.parquet")
valid_raw = load_split("validation.parquet")
test_raw  = load_split("test.parquet")

print(f"  Train utterances:      {len(train_raw)}")
print(f"  Validation utterances: {len(valid_raw)}")
print(f"  Test utterances:       {len(test_raw)}")
print(f"  Columns: {list(train_raw.columns)}")

# Debug: show unique conv_ids and sample
print(f"\n  Unique conv_ids in train: {train_raw['conv_id'].nunique()}")
print(f"  Sample rows:")
print(train_raw.head(6)[["conv_id", "utterance_idx", "speaker_idx", "utterance"]].to_string())


# ──────────────────────────────────────────────────────────────────────────────
# STEP 2 — RECONSTRUCT CONVERSATION PAIRS
#
# Pair ALL consecutive turns within each conversation.
# We don't enforce speaker order — both sides of empathetic dialogue are useful.
# The situation (prompt) provides emotional context for the whole conversation.
# ──────────────────────────────────────────────────────────────────────────────

def reconstruct_pairs(df, split_name):
    pairs        = []
    skipped_empty = 0

    for conv_id, group in df.groupby("conv_id"):
        group     = group.sort_values("utterance_idx").reset_index(drop=True)
        situation = group["prompt"].iloc[0]
        emotion   = group["context"].iloc[0]

        # Pair every consecutive (i, i+1) turn — natural conversation flow
        for i in range(len(group) - 1):
            user_utt = group.iloc[i]["utterance"].strip()
            asst_utt = group.iloc[i + 1]["utterance"].strip()

            if not user_utt or not asst_utt or user_utt == "nan" or asst_utt == "nan":
                skipped_empty += 1
                continue

            pairs.append({
                "conv_id":   conv_id,
                "situation": situation,
                "emotion":   emotion,
                "prompt":    user_utt,
                "response":  asst_utt,
            })

    result = pd.DataFrame(pairs)
    print(f"  {split_name}: {train_raw['conv_id'].nunique() if split_name == 'train' else len(df)} "
          f"utterances → {len(result)} pairs (skipped empty: {skipped_empty})")
    return result


print("\nReconstructing conversation pairs...")
train_df = reconstruct_pairs(train_raw, "train")
valid_df = reconstruct_pairs(valid_raw, "valid")
test_df  = reconstruct_pairs(test_raw,  "test")

print(f"\nPair counts: train={len(train_df)}  valid={len(valid_df)}  test={len(test_df)}")

if len(train_df) < 100:
    print("\nERROR: Too few pairs generated. Dumping debug info:")
    print(f"  train_raw dtypes:\n{train_raw.dtypes}")
    print(f"  Unique conv_ids: {train_raw['conv_id'].nunique()}")
    print(f"  utterance_idx unique values: {sorted(train_raw['utterance_idx'].unique()[:10])}")
    raise RuntimeError("Pairing failed — check debug output above")


# ──────────────────────────────────────────────────────────────────────────────
# STEP 3 — QUALITY FILTERING
# ──────────────────────────────────────────────────────────────────────────────

def filter_quality(df, split_name):
    before = len(df)

    df = df[df["response"].str.len() >= MIN_RESPONSE_LEN]
    df = df[df["prompt"].str.len()   >= MIN_PROMPT_LEN]

    # Drop short question-only responses
    is_short_question = (
        df["response"].str.strip().str.endswith("?") &
        (df["response"].str.len() < 80)
    )
    df = df[~is_short_question]

    # Drop truncated responses (no sentence-ending punctuation)
    df = df[df["response"].str.strip().str[-1].isin([".", "!", "?", '"', "'", "…"])]

    # Drop exact duplicate responses
    df = df.drop_duplicates(subset=["response"])

    df = df.reset_index(drop=True)
    print(f"  {split_name}: {before} → {len(df)} rows after quality filter")
    return df


print("\nFiltering for quality...")
train_df = filter_quality(train_df, "train")
valid_df = filter_quality(valid_df, "valid")
test_df  = filter_quality(test_df,  "test")


# ──────────────────────────────────────────────────────────────────────────────
# STEP 4 — SAMLOWE EMOTION LABELLING
# ──────────────────────────────────────────────────────────────────────────────

def score_to_intensity(score: float) -> str:
    if score >= 0.60:   return "high"
    elif score >= 0.30: return "mid"
    else:               return "low"


def batch_emotion_tokens(clf, texts, top_k, desc):
    results = []
    for i in tqdm(range(0, len(texts), EMOTION_BATCH_SIZE), desc=desc):
        batch     = [t[:512] for t in texts[i: i + EMOTION_BATCH_SIZE]]
        batch_out = clf(batch)
        for row_scores in batch_out:
            top = sorted(row_scores, key=lambda x: x["score"], reverse=True)[:top_k]
            results.append(" ".join(
                f"<{r['label']}:{score_to_intensity(r['score'])}>" for r in top
            ))
    return results


def label_split(df, split_name, cache_path):
    if Path(cache_path).exists():
        print(f"  Cache found for {split_name} → {cache_path}")
        cached = pd.read_parquet(cache_path)
        if len(cached) == len(df):
            df = df.copy()
            df["user_emotions"]     = cached["user_emotions"].values
            df["response_emotions"] = cached["response_emotions"].values
            return df
        print(f"  Cache size mismatch ({len(cached)} vs {len(df)}) — rebuilding...")

    print(f"  Running samlowe on {split_name} ({len(df)} rows)...")

    device = "mps"  if torch.backends.mps.is_available()  else \
             "cuda" if torch.cuda.is_available()           else "cpu"
    print(f"  Device: {device}")

    clf = pipeline(
        "text-classification",
        model="SamLowe/roberta-base-go_emotions",
        top_k=None,
        device=device,
        truncation=True,
        max_length=512,
    )

    df = df.copy()
    df["user_emotions"] = batch_emotion_tokens(
        clf, df["prompt"].tolist(), top_k=5,
        desc=f"  {split_name} prompts"
    )
    df["response_emotions"] = batch_emotion_tokens(
        clf, df["response"].tolist(), top_k=3,
        desc=f"  {split_name} responses"
    )

    del clf
    gc.collect()
    if device == "mps":    torch.mps.empty_cache()
    elif device == "cuda": torch.cuda.empty_cache()

    df[["user_emotions", "response_emotions"]].to_parquet(cache_path, index=False)
    print(f"  Saved cache → {cache_path}")
    return df


print("\nRunning SamLowe emotion labelling...")
train_df = label_split(train_df, "train", f"{OUTPUT_DIR}/cache_train.parquet")
valid_df = label_split(valid_df, "valid", f"{OUTPUT_DIR}/cache_valid.parquet")
test_df  = label_split(test_df,  "test",  f"{OUTPUT_DIR}/cache_test.parquet")


# ──────────────────────────────────────────────────────────────────────────────
# STEP 5 — SAVE FINAL LABELED PARQUETS
# ──────────────────────────────────────────────────────────────────────────────

train_df.to_parquet(f"{OUTPUT_DIR}/train_labeled.parquet", index=False)
valid_df.to_parquet(f"{OUTPUT_DIR}/valid_labeled.parquet", index=False)
test_df.to_parquet(f"{OUTPUT_DIR}/test_labeled.parquet",   index=False)

print(f"\n✅ Done.")
print(f"   train_labeled.parquet — {len(train_df)} rows")
print(f"   valid_labeled.parquet — {len(valid_df)} rows")
print(f"   test_labeled.parquet  — {len(test_df)} rows")

print(f"\nSample row:")
row = train_df.iloc[0]
print(f"  situation:       {row['situation'][:80]}...")
print(f"  prompt:          {row['prompt'][:80]}...")
print(f"  response:        {row['response'][:80]}...")
print(f"  user_emotions:   {row['user_emotions']}")
print(f"  resp_emotions:   {row['response_emotions']}")

print(f"\nNEXT: python prepare_mlx_data.py")
