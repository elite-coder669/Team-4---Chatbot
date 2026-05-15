# # """
# # register_tokens.py — Run ONCE before training to register emotion special tokens.

# # This patches the tokenizer in ./gemma2-mlx so that tokens like <sadness:high>
# # are treated as single atomic tokens instead of being split into subwords
# # ['<', 'sad', 'ness', ':', 'high', '>'].

# # Without this, emotion conditioning is blurry — the model has to piece together
# # meaning across 5-6 subword tokens rather than receiving one clean signal.

# # Usage:
# #     python register_tokens.py

# # Run order:
# #     1. python register_tokens.py      ← this file
# #     2. python clean_and_prepare_data.py
# #     3. python prepare_mlx_data.py
# #     4. ./train_mlx.sh
# # """

# # from transformers import AutoTokenizer

# # MODEL_PATH = "./gemma2-mlx"

# # # GoEmotions labels — must match SamLowe/roberta-base-go_emotions exactly
# # GO_EMOTION_LABELS = [
# #     "admiration", "amusement", "anger", "annoyance", "approval", "caring",
# #     "confusion", "curiosity", "desire", "disappointment", "disapproval",
# #     "disgust", "embarrassment", "excitement", "fear", "gratitude", "grief",
# #     "joy", "love", "nervousness", "optimism", "pride", "realization",
# #     "relief", "remorse", "sadness", "surprise", "neutral",
# # ]

# # emotion_tokens = [
# #     f"<{label}:{intensity}>"
# #     for label in GO_EMOTION_LABELS
# #     for intensity in ["high", "mid", "low"]
# # ]

# # print(f"Loading tokenizer from {MODEL_PATH}...")
# # tokenizer = AutoTokenizer.from_pretrained(MODEL_PATH)

# # before = len(tokenizer)
# # tokenizer.add_special_tokens({"additional_special_tokens": emotion_tokens})
# # after = len(tokenizer)

# # tokenizer.save_pretrained(MODEL_PATH)

# # print(f"Vocab size: {before} → {after} (+{after - before} emotion tokens)")
# # print(f"Saved to {MODEL_PATH} ✅")
# # print()
# # print("NOTE: MLX-LM handles embedding resize automatically during training.")
# # print("      You do NOT need to manually resize — just run train_mlx.sh next.")


# """
# register_tokens.py — Run ONCE before training to register emotion special tokens.

# This patches the tokenizer in ./mistral-mlx so that tokens like <sadness:high>
# are treated as single atomic tokens instead of being split into subwords
# ['<', 'sad', 'ness', ':', 'high', '>'].

# Without this, emotion conditioning is blurry — the model has to piece together
# meaning across 5-6 subword tokens rather than receiving one clean signal.

# Usage:
#     python register_tokens.py

# Run order:
#     1. python register_tokens.py      ← this file
#     2. python clean_and_prepare_data.py
#     3. python prepare_mlx_data.py
#     4. ./train_mlx.sh
# """

# from transformers import AutoTokenizer

# MODEL_PATH = "./mistral-hf"

# # GoEmotions labels — must match SamLowe/roberta-base-go_emotions exactly
# GO_EMOTION_LABELS = [
#     "admiration", "amusement", "anger", "annoyance", "approval", "caring",
#     "confusion", "curiosity", "desire", "disappointment", "disapproval",
#     "disgust", "embarrassment", "excitement", "fear", "gratitude", "grief",
#     "joy", "love", "nervousness", "optimism", "pride", "realization",
#     "relief", "remorse", "sadness", "surprise", "neutral",
# ]

# emotion_tokens = [
#     f"<{label}:{intensity}>"
#     for label in GO_EMOTION_LABELS
#     for intensity in ["high", "mid", "low"]
# ]

# print(f"Loading tokenizer from {MODEL_PATH}...")
# tokenizer = AutoTokenizer.from_pretrained(MODEL_PATH)

# before = len(tokenizer)
# tokenizer.add_special_tokens({"additional_special_tokens": emotion_tokens})
# after = len(tokenizer)

# tokenizer.save_pretrained(MODEL_PATH)

# print(f"Vocab size: {before} → {after} (+{after - before} emotion tokens)")
# print(f"Saved to {MODEL_PATH} ✅")
# print()
# print("NOTE: MLX-LM handles embedding resize automatically during training.")
# print("      You do NOT need to manually resize — just run train_mlx.sh next.")

"""
register_tokens.py — Run ONCE before training to register emotion special tokens.

Patches the tokenizer in ./mistral-hf so that tokens like <sadness:high>
are treated as single atomic tokens instead of being split into subwords.

IMPORTANT: Run this BEFORE mlx_lm.convert so the embedding matrix is
built at the correct size (32852) from the start.

Run order:
    1. python register_tokens.py          ← patches ./mistral-hf tokenizer
    2. python -m mlx_lm.convert ...       ← bakes correct vocab size into model
    3. python clean_and_prepare_data.py
    4. python prepare_mlx_data.py
    5. ./train_mlx.sh
"""

import json
from pathlib import Path
from transformers import AutoTokenizer

MODEL_PATH = "./mistral-hf"   # patch HF source BEFORE conversion

# GoEmotions labels — must match SamLowe/roberta-base-go_emotions exactly
GO_EMOTION_LABELS = [
    "admiration", "amusement", "anger", "annoyance", "approval", "caring",
    "confusion", "curiosity", "desire", "disappointment", "disapproval",
    "disgust", "embarrassment", "excitement", "fear", "gratitude", "grief",
    "joy", "love", "nervousness", "optimism", "pride", "realization",
    "relief", "remorse", "sadness", "surprise", "neutral",
]

emotion_tokens = [
    f"<{label}:{intensity}>"
    for label in GO_EMOTION_LABELS
    for intensity in ["high", "mid", "low"]
]

print(f"Loading tokenizer from {MODEL_PATH}...")
tokenizer = AutoTokenizer.from_pretrained(MODEL_PATH)

# Preserve chat_template before save_pretrained overwrites tokenizer_config.json
chat_template = tokenizer.chat_template
print(f"Preserving chat_template: {'found ✅' if chat_template else 'NOT FOUND ⚠️'}")

before = len(tokenizer)
tokenizer.add_special_tokens({"additional_special_tokens": emotion_tokens})
after = len(tokenizer)

tokenizer.save_pretrained(MODEL_PATH)

# Restore chat_template if it was wiped during save
if chat_template:
    config_path = Path(MODEL_PATH) / "tokenizer_config.json"
    with open(config_path) as f:
        config = json.load(f)
    if not config.get("chat_template"):
        config["chat_template"] = chat_template
        with open(config_path, "w") as f:
            json.dump(config, f, indent=2)
        print("chat_template restored to tokenizer_config.json ✅")
    else:
        print("chat_template intact after save ✅")

print(f"\nVocab size: {before} → {after} (+{after - before} emotion tokens)")
print(f"Saved to {MODEL_PATH} ✅")
print()
print("Next step: reconvert the model so embedding matrix matches new vocab size.")
print("  python -m mlx_lm.convert \\")
print("      --hf-path ./mistral-hf \\")
print("      --mlx-path ./mistral-mlx \\")
print("      --dtype bfloat16 \\")
print("      --q-bits 4")