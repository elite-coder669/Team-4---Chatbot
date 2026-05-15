from huggingface_hub import login, snapshot_download
import os



# ── Old Mistral Download (commented out) ──────────────────────────────────────
# from huggingface_hub import snapshot_download
# from tqdm import tqdm
#
# print("Starting download...")
#
# snapshot_download(
#     repo_id="mistralai/Mistral-7B-Instruct-v0.3",
#     local_dir="./mistral-hf",
#     ignore_patterns=["consolidated.safetensors"],  # skip the 14.5GB mistral-inference blob
# )
#
# print("Download complete ✅")
# print("Now run the convert command:")
# print("python -m mlx_lm.convert --hf-path ./mistral-hf --mlx-path ./mistral-mlx --dtype bfloat16 --q-bits 4")
# ─────────────────────────────────────────────────────────────────────────────

# ── New: Llama-3.1 + emotion-llama-lora ──────────────────────────────────────
# Run this once from the Model/ directory before starting the server.
# Downloads are resumable — safe to Ctrl+C and re-run.
# python download.py
# ─────────────────────────────────────────────────────────────────────────────

login(token=HF_TOKEN)

# Step 1 — Download Meta-Llama-3.1-8B-Instruct into ./llama-mlx
print("=" * 60)
print("Step 1/2 — Downloading Meta-Llama-3.1-8B-Instruct 4-bit (~5 GB)")
print("Destination: ./llama-mlx")
print("=" * 60)
snapshot_download(
    repo_id="mlx-community/Meta-Llama-3.1-8B-Instruct-4bit",
    local_dir="./llama-mlx",
    token=HF_TOKEN,
)
print("✅ Llama-3.1 download complete!\n")

# Step 2 — Download emotion-llama-lora adapter into ./emotion-llama-lora
print("=" * 60)
print("Step 2/2 — Downloading emotion-llama-lora adapter (~40 MB)")
print("Destination: ./emotion-llama-lora")
print("=" * 60)
snapshot_download(
    repo_id="emo-llama/emotion-llama-lora",
    local_dir="./emotion-llama-lora",
    token=HF_TOKEN,
    ignore_patterns=["checkpoint-*"],
)
print("✅ LoRA adapter download complete!\n")

print("=" * 60)
print("All downloads complete! You can now start the server:")
print("  cd api && bash start.sh")
print("=" * 60)