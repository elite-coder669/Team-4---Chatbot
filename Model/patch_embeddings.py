"""
patch_embeddings.py — Resize embed_tokens AND lm_head in the converted MLX model.

Both matrices are tied to vocab size and must match the tokenizer (32852).

Run ONCE after mlx_lm.convert:
    python patch_embeddings.py
"""

import json
import torch
from pathlib import Path
from safetensors import safe_open
from safetensors.torch import save_file

MODEL_PATH   = Path("./mistral-mlx")
TARGET_VOCAB = 32852   # 32768 base + 84 emotion tokens

TARGETS = ["embed_tokens", "lm_head"]   # both need resizing

# ──────────────────────────────────────────────────────────────────────────────
# FIND WHICH SHARDS CONTAIN THE TARGET WEIGHTS
# ──────────────────────────────────────────────────────────────────────────────

weight_files = sorted(MODEL_PATH.glob("*.safetensors"))
assert weight_files, f"No safetensors found in {MODEL_PATH}"

# shard_path → {key: tensor}
shard_map = {}   # which shard each target key lives in
for wf in weight_files:
    with safe_open(str(wf), framework="pt") as f:
        for k in f.keys():
            for target in TARGETS:
                if target in k and "weight" in k:
                    shard_map[k] = wf
                    print(f"Found {k} in {wf.name}")

assert shard_map, "No target weights found"

# ──────────────────────────────────────────────────────────────────────────────
# GROUP KEYS BY SHARD, PATCH, SAVE
# ──────────────────────────────────────────────────────────────────────────────

# Build reverse map: shard → list of keys to patch in it
from collections import defaultdict
shard_to_keys = defaultdict(list)
for k, wf in shard_map.items():
    shard_to_keys[wf].append(k)

for wf, patch_keys in shard_to_keys.items():
    print(f"\nProcessing {wf.name}...")
    
    # Load all weights in this shard
    weights = {}
    with safe_open(str(wf), framework="pt") as f:
        for k in f.keys():
            weights[k] = f.get_tensor(k)
    
    for key in patch_keys:
        tensor = weights[key]
        current_vocab = tensor.shape[0]
        hidden_dim    = tensor.shape[1]
        
        print(f"  {key}: {tensor.shape} dtype={tensor.dtype}")
        
        if current_vocab == TARGET_VOCAB:
            print(f"  Already correct size. Skipping.")
            continue
        
        n_new    = TARGET_VOCAB - current_vocab
        std      = float(tensor.float().std()) * 0.02
        new_rows = torch.randn(n_new, hidden_dim, dtype=tensor.dtype) * std
        extended = torch.cat([tensor, new_rows], dim=0)
        weights[key] = extended
        print(f"  Extended: {tensor.shape} → {extended.shape} ✅")
    
    save_file(weights, str(wf))
    print(f"  Saved {wf.name} ✅")

# ──────────────────────────────────────────────────────────────────────────────
# UPDATE config.json
# ──────────────────────────────────────────────────────────────────────────────

config_path = MODEL_PATH / "config.json"
with open(config_path) as f:
    config = json.load(f)

old_vocab = config.get("vocab_size")
config["vocab_size"] = TARGET_VOCAB

with open(config_path, "w") as f:
    json.dump(config, f, indent=2)

print(f"\nconfig.json vocab_size: {old_vocab} → {TARGET_VOCAB} ✅")
print()
print("Done. Run training now:")
print("  rm -rf ./adapters/* ./logs/*")
print("  ./train_mlx.sh")