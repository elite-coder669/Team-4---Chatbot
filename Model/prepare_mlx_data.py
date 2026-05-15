# """
# prepare_mlx_data.py — Convert labeled parquets to MLX-ready JSONL.

# FORMAT: {"prompt": "...", "completion": "..."} — the format that works
# with 4-bit quantized models in MLX-LM 0.31.1.

# The messages format caused negative loss due to incorrect prompt masking
# in the quantized model path. This format does explicit prompt masking:
#   - prompt  → model reads but loss is NOT computed on this
#   - completion → loss IS computed on this (what model learns)

# Usage:
#     python prepare_mlx_data.py

# Outputs:
#     ./data/train.jsonl
#     ./data/valid.jsonl
#     ./data/test.jsonl
#     ./data/data_summary.txt
# """

# import json
# import numpy as np
# import pandas as pd
# from pathlib import Path

# # ──────────────────────────────────────────────────────────────────────────────
# # CONFIG
# # ──────────────────────────────────────────────────────────────────────────────

# DATA_RAW_DIR = "./data_raw"
# OUTPUT_DIR   = "./data"

# Path(OUTPUT_DIR).mkdir(exist_ok=True)


# # ──────────────────────────────────────────────────────────────────────────────
# # LOAD PARQUETS
# # ──────────────────────────────────────────────────────────────────────────────

# print("Loading labeled parquets...")
# train_df = pd.read_parquet(f"{DATA_RAW_DIR}/train_labeled.parquet")
# valid_df = pd.read_parquet(f"{DATA_RAW_DIR}/valid_labeled.parquet")
# test_df  = pd.read_parquet(f"{DATA_RAW_DIR}/test_labeled.parquet")

# print(f"  Train: {len(train_df)}  Valid: {len(valid_df)}  Test: {len(test_df)}")


# # ──────────────────────────────────────────────────────────────────────────────
# # BUILD PROMPT / COMPLETION FORMAT
# #
# # prompt    → masked (model reads for context, no loss computed)
# # completion → trained on (model learns to generate this)
# #
# # User emotions go in the prompt as conditioning signal.
# # Response emotions go in the prompt as tone instruction (not predicted).
# # The clean empathetic response is the completion the model learns.
# #
# # This is the format that produced clean val loss 4.798 → 1.777
# # in the first successful training run.
# # ──────────────────────────────────────────────────────────────────────────────

# EOS = "<eos>"

# def build_record(row):
#     prompt = (
#         f"Situation: {row['situation']}\n"
#         f"User Emotion: {row['user_emotions']}\n"
#         f"Respond with tone: {row['response_emotions']}\n"
#         f"User: {row['prompt']}\n"
#         f"Assistant: "
#     )
#     completion = f"{row['response'].strip()}{EOS}"
#     return {"prompt": prompt, "completion": completion}


# print("\nBuilding prompt/completion records...")
# train_records = [build_record(row) for _, row in train_df.iterrows()]
# valid_records = [build_record(row) for _, row in valid_df.iterrows()]
# test_records  = [build_record(row) for _, row in test_df.iterrows()]


# # ──────────────────────────────────────────────────────────────────────────────
# # SEQUENCE LENGTH + ITER CALCULATION
# # ──────────────────────────────────────────────────────────────────────────────

# train_lens = [
#     len(r["prompt"]) + len(r["completion"])
#     for r in train_records
# ]

# recommended_seq_len = int(np.percentile(train_lens, 90) / 3.5) + 50
# effective_batch     = 32   # batch_size(2) * grad_accumulation(16)
# iters               = int((len(train_records) / effective_batch) * 3)

# print(f"\nSequence length p90: {np.percentile(train_lens, 90):.0f} chars")
# print(f"Recommended --max-seq-length: {recommended_seq_len}")
# print(f"Recommended --iters (3 epochs): {iters}")


# # ──────────────────────────────────────────────────────────────────────────────
# # WRITE JSONL
# # ──────────────────────────────────────────────────────────────────────────────

# def write_jsonl(records, path):
#     with open(path, "w") as f:
#         for r in records:
#             f.write(json.dumps(r) + "\n")
#     print(f"  Wrote {len(records)} rows → {path}")


# print("\nWriting JSONL files...")
# write_jsonl(train_records, f"{OUTPUT_DIR}/train.jsonl")
# write_jsonl(valid_records, f"{OUTPUT_DIR}/valid.jsonl")
# write_jsonl(test_records,  f"{OUTPUT_DIR}/test.jsonl")


# # ──────────────────────────────────────────────────────────────────────────────
# # SUMMARY
# # ──────────────────────────────────────────────────────────────────────────────

# sample  = train_records[0]
# summary = f"""Data Summary — prompt/completion format
# ═══════════════════════════════════════════════════════
# Source:           facebook/empathetic_dialogues (HuggingFace)
# Format:           prompt/completion (explicit masking)
# Split strategy:   by conv_id (no conversation leaks)

# Rows:
#   Train:          {len(train_records)}
#   Valid:          {len(valid_records)}
#   Test:           {len(test_records)}

# Sequence length (chars):
#   p50:            {np.percentile(train_lens, 50):.0f}
#   p90:            {np.percentile(train_lens, 90):.0f}
#   max:            {max(train_lens):.0f}

# Recommended --max-seq-length:             {recommended_seq_len}
# Recommended --iters (3 epochs, batch 32): {iters}

# Sample record:
# ───────────────────────────────────────────────────────
# PROMPT:
# {sample["prompt"]}

# COMPLETION:
# {sample["completion"]}
# ═══════════════════════════════════════════════════════
# """

# with open(f"{OUTPUT_DIR}/data_summary.txt", "w") as f:
#     f.write(summary)

# print(summary)
# print(f"✅ Data ready.")
# print(f"   rm -rf ./adapters/")
# print(f"   ./train_mlx.sh")

# """
# prepare_mlx_data.py — Convert labeled parquets to MLX-ready JSONL.

# FORMAT: {"prompt": "...", "completion": "..."} — the format that works
# with 4-bit quantized models in MLX-LM 0.31.1.

# The messages format caused negative loss due to incorrect prompt masking
# in the quantized model path. This format does explicit prompt masking:
#   - prompt  → model reads but loss is NOT computed on this
#   - completion → loss IS computed on this (what model learns)

# Usage:
#     python prepare_mlx_data.py

# Outputs:
#     ./data/train.jsonl
#     ./data/valid.jsonl
#     ./data/test.jsonl
#     ./data/data_summary.txt
# """

# import json
# import numpy as np
# import pandas as pd
# from pathlib import Path

# # ──────────────────────────────────────────────────────────────────────────────
# # CONFIG
# # ──────────────────────────────────────────────────────────────────────────────

# DATA_RAW_DIR = "./data_raw"
# OUTPUT_DIR   = "./data"

# Path(OUTPUT_DIR).mkdir(exist_ok=True)


# # ──────────────────────────────────────────────────────────────────────────────
# # LOAD PARQUETS
# # ──────────────────────────────────────────────────────────────────────────────

# print("Loading labeled parquets...")
# train_df = pd.read_parquet(f"{DATA_RAW_DIR}/train_labeled.parquet")
# valid_df = pd.read_parquet(f"{DATA_RAW_DIR}/valid_labeled.parquet")
# test_df  = pd.read_parquet(f"{DATA_RAW_DIR}/test_labeled.parquet")

# print(f"  Train: {len(train_df)}  Valid: {len(valid_df)}  Test: {len(test_df)}")


# # ──────────────────────────────────────────────────────────────────────────────
# # BUILD PROMPT / COMPLETION FORMAT
# #
# # prompt    → masked (model reads for context, no loss computed)
# # completion → trained on (model learns to generate this)
# #
# # User emotions go in the prompt as conditioning signal.
# # Response emotions go in the prompt as tone instruction (not predicted).
# # The clean empathetic response is the completion the model learns.
# #
# # Mistral EOS token is </s> — differs from Gemma's <eos>.
# # ──────────────────────────────────────────────────────────────────────────────

# EOS = "</s>"   # Mistral-7B-Instruct-v0.3 EOS token

# def build_record(row):
#     prompt = (
#         f"Situation: {row['situation']}\n"
#         f"User Emotion: {row['user_emotions']}\n"
#         f"Respond with tone: {row['response_emotions']}\n"
#         f"User: {row['prompt']}\n"
#         f"Assistant: "
#     )
#     completion = f"{row['response'].strip()}{EOS}"
#     return {"prompt": prompt, "completion": completion}


# print("\nBuilding prompt/completion records...")
# train_records = [build_record(row) for _, row in train_df.iterrows()]
# valid_records = [build_record(row) for _, row in valid_df.iterrows()]
# test_records  = [build_record(row) for _, row in test_df.iterrows()]


# # ──────────────────────────────────────────────────────────────────────────────
# # SEQUENCE LENGTH + ITER CALCULATION
# # ──────────────────────────────────────────────────────────────────────────────

# train_lens = [
#     len(r["prompt"]) + len(r["completion"])
#     for r in train_records
# ]

# recommended_seq_len = int(np.percentile(train_lens, 90) / 3.5) + 50
# effective_batch     = 32   # batch_size(2) * grad_accumulation(16)
# iters               = int((len(train_records) / effective_batch) * 3)

# print(f"\nSequence length p90: {np.percentile(train_lens, 90):.0f} chars")
# print(f"Recommended --max-seq-length: {recommended_seq_len}")
# print(f"Recommended --iters (3 epochs): {iters}")


# # ──────────────────────────────────────────────────────────────────────────────
# # WRITE JSONL
# # ──────────────────────────────────────────────────────────────────────────────

# def write_jsonl(records, path):
#     with open(path, "w") as f:
#         for r in records:
#             f.write(json.dumps(r) + "\n")
#     print(f"  Wrote {len(records)} rows → {path}")


# print("\nWriting JSONL files...")
# write_jsonl(train_records, f"{OUTPUT_DIR}/train.jsonl")
# write_jsonl(valid_records, f"{OUTPUT_DIR}/valid.jsonl")
# write_jsonl(test_records,  f"{OUTPUT_DIR}/test.jsonl")


# # ──────────────────────────────────────────────────────────────────────────────
# # SUMMARY
# # ──────────────────────────────────────────────────────────────────────────────

# sample  = train_records[0]
# summary = f"""Data Summary — prompt/completion format
# ═══════════════════════════════════════════════════════
# Source:           facebook/empathetic_dialogues (HuggingFace)
# Format:           prompt/completion (explicit masking)
# Model:            Mistral-7B-Instruct-v0.3
# EOS token:        </s>
# Split strategy:   by conv_id (no conversation leaks)

# Rows:
#   Train:          {len(train_records)}
#   Valid:          {len(valid_records)}
#   Test:           {len(test_records)}

# Sequence length (chars):
#   p50:            {np.percentile(train_lens, 50):.0f}
#   p90:            {np.percentile(train_lens, 90):.0f}
#   max:            {max(train_lens):.0f}

# Recommended --max-seq-length:             {recommended_seq_len}
# Recommended --iters (3 epochs, batch 32): {iters}

# Sample record:
# ───────────────────────────────────────────────────────
# PROMPT:
# {sample["prompt"]}

# COMPLETION:
# {sample["completion"]}
# ═══════════════════════════════════════════════════════
# """

# with open(f"{OUTPUT_DIR}/data_summary.txt", "w") as f:
#     f.write(summary)

# print(summary)
# print(f"✅ Data ready.")
# print(f"   rm -rf ./adapters/")
# print(f"   ./train_mlx.sh")

"""
prepare_mlx_data.py — Convert labeled parquets to MLX-ready JSONL.

V2 FORMAT CHANGE:
  response_emotions moved from prompt → completion (Autonomous format).
  Model now predicts its own emotional tone before generating the response.

  V1: Prompt has "Respond with tone: <tokens>" → model was TOLD the tone
  V2: Completion starts with "<tokens>" → model PREDICTS the tone itself

  --mask-prompt in train_mlx.sh ensures loss is only computed on the
  completion — no more hallucinations from memorising prompt label words.

Usage:
    python prepare_mlx_data.py

Outputs:
    ./data/train.jsonl
    ./data/valid.jsonl
    ./data/test.jsonl
    ./data/data_summary.txt
"""

import json
import numpy as np
import pandas as pd
from pathlib import Path

# ──────────────────────────────────────────────────────────────────────────────
# CONFIG
# ──────────────────────────────────────────────────────────────────────────────

DATA_RAW_DIR = "./data_raw"
OUTPUT_DIR   = "./data"

Path(OUTPUT_DIR).mkdir(exist_ok=True)

# ──────────────────────────────────────────────────────────────────────────────
# LOAD PARQUETS
# ──────────────────────────────────────────────────────────────────────────────

print("Loading labeled parquets...")
train_df = pd.read_parquet(f"{DATA_RAW_DIR}/train_labeled.parquet")
valid_df = pd.read_parquet(f"{DATA_RAW_DIR}/valid_labeled.parquet")
test_df  = pd.read_parquet(f"{DATA_RAW_DIR}/test_labeled.parquet")

print(f"  Train: {len(train_df)}  Valid: {len(valid_df)}  Test: {len(test_df)}")

# ──────────────────────────────────────────────────────────────────────────────
# BUILD PROMPT / COMPLETION — V2 AUTONOMOUS FORMAT
#
# prompt:
#   - Situation + User Emotion only (no tone instruction)
#   - Fully masked — model reads for context, zero loss computed here
#
# completion:
#   - Starts with response_emotions tokens (model learns to predict these)
#   - Followed by the empathetic response text
#   - Ends with Mistral EOS </s>
#
# This teaches the model a "Chain of Emotion":
#   read context → predict tone → generate response anchored to that tone
# ──────────────────────────────────────────────────────────────────────────────

EOS = "</s>"   # Mistral-7B-Instruct-v0.3 EOS token

def build_record(row):
    prompt = (
        f"Situation: {row['situation']}\n"
        f"User Emotion: {row['user_emotions']}\n"
        f"User: {row['prompt']}\n"
        f"Assistant: "
    )
    # response_emotions now leads the completion — model predicts tone first
    completion = f"{row['response_emotions']} {row['response'].strip()}{EOS}"
    return {"prompt": prompt, "completion": completion}


print("\nBuilding V2 prompt/completion records...")
train_records = [build_record(row) for _, row in train_df.iterrows()]
valid_records = [build_record(row) for _, row in valid_df.iterrows()]
test_records  = [build_record(row) for _, row in test_df.iterrows()]

# ──────────────────────────────────────────────────────────────────────────────
# SEQUENCE LENGTH + ITER CALCULATION
#
# effective_batch = batch_size(1) * grad_accumulation(32) = 32
# seq_len floored at 512 to stop truncation warnings from V1
# ──────────────────────────────────────────────────────────────────────────────

train_lens = [
    len(r["prompt"]) + len(r["completion"])
    for r in train_records
]

recommended_seq_len = max(512, int(np.percentile(train_lens, 90) / 3.5) + 50)
effective_batch     = 32   # batch_size(1) * grad_accumulation(32)
iters               = int((len(train_records) / effective_batch) * 3)

print(f"\nSequence length p90: {np.percentile(train_lens, 90):.0f} chars")
print(f"Recommended --max-seq-length: {recommended_seq_len}")
print(f"Recommended --iters (3 epochs): {iters}")

# ──────────────────────────────────────────────────────────────────────────────
# WRITE JSONL
# ──────────────────────────────────────────────────────────────────────────────

def write_jsonl(records, path):
    with open(path, "w") as f:
        for r in records:
            f.write(json.dumps(r) + "\n")
    print(f"  Wrote {len(records)} rows → {path}")

print("\nWriting JSONL files...")
write_jsonl(train_records, f"{OUTPUT_DIR}/train.jsonl")
write_jsonl(valid_records, f"{OUTPUT_DIR}/valid.jsonl")
write_jsonl(test_records,  f"{OUTPUT_DIR}/test.jsonl")

# ──────────────────────────────────────────────────────────────────────────────
# SUMMARY
# ──────────────────────────────────────────────────────────────────────────────

sample  = train_records[0]
summary = f"""Data Summary — V2 prompt/completion format
═══════════════════════════════════════════════════════
Source:           facebook/empathetic_dialogues (HuggingFace)
Format:           V2 autonomous (response_emotions in completion)
Model:            Mistral-7B-Instruct-v0.3
EOS token:        </s>
Split strategy:   by conv_id (no conversation leaks)

Rows:
  Train:          {len(train_records)}
  Valid:          {len(valid_records)}
  Test:           {len(test_records)}

Sequence length (chars):
  p50:            {np.percentile(train_lens, 50):.0f}
  p90:            {np.percentile(train_lens, 90):.0f}
  max:            {max(train_lens):.0f}

Recommended --max-seq-length:             {recommended_seq_len}
Recommended --iters (3 epochs, batch 32): {iters}

Sample record:
───────────────────────────────────────────────────────
PROMPT:
{sample["prompt"]}

COMPLETION:
{sample["completion"]}
═══════════════════════════════════════════════════════
"""

with open(f"{OUTPUT_DIR}/data_summary.txt", "w") as f:
    f.write(summary)

print(summary)
print(f"✅ Data ready.")
print(f"   rm -rf ./adapters/")
print(f"   ./train_mlx.sh")