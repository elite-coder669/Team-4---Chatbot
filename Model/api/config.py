import os

# ── Llama-3.1 + emotion-llama-lora ────────────────────────────────
# Set to local paths so mlx_lm loads from disk (no runtime download).
# Run the download script once before starting the server.
BASE_MODEL   = os.getenv("BASE_MODEL",   "./llama-mlx")
ADAPTER_PATH = os.getenv("ADAPTER_PATH", "./emotion-llama-lora")

# Legacy alias so other parts of the codebase don't break
MODEL_PATH   = BASE_MODEL

MAX_HISTORY = 10

# Hugging Face token — needed only for the one-time download
HF_TOKEN = os.getenv("HUGGINGFACE_TOKEN", None)

# Hugging Face BitNet Model for Summarization
BITNET_MODEL_ID = "1bitLLM/bitnet_b1_58-large"

# How long models stay in RAM without requests (in minutes)
IDLE_TTL_MINUTES = int(os.getenv("IDLE_TTL_MINUTES", "10"))

# Redis queue
REDIS_URL = os.getenv("REDIS_URL", "redis://localhost:6379/0")
