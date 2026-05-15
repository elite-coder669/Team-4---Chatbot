# #!/bin/bash
# # ══════════════════════════════════════════════════════════════════════════════
# # train_mlx.sh — MLX LoRA fine-tuning for Gemma-2-9B on Apple Silicon
# #
# # FULL SETUP (run once, in order):
# #   pip install mlx-lm huggingface_hub datasets transformers torch
# #   python -m mlx_lm.convert \
# #       --hf-path google/gemma-2-9b-it \
# #       --mlx-path ./gemma2-mlx \
# #       --dtype bfloat16
# #   python register_tokens.py          ← registers GoEmotions tokens
# #   python clean_and_prepare_data.py   ← downloads HF dataset, labels, saves parquets
# #   python prepare_mlx_data.py         ← creates JSONL, prints recommended --iters
# #
# # TRAIN:
# #   chmod +x train_mlx.sh && ./train_mlx.sh
# #
# # MONITOR (second terminal while training runs):
# #   python monitor.py
# #
# # RESUME (stop and restart anytime):
# #   Just run ./train_mlx.sh again — auto-detects adapter checkpoint
# #
# # FOR OTHER MODELS (Mistral, Llama):
# #   1. Convert the model to MLX format (mlx_lm.convert)
# #   2. Run register_tokens.py pointing to the new model path
# #   3. Run prepare_mlx_data.py (same ./data_raw/ parquets — same split)
# #   4. Copy this file, update MODEL_PATH, HF_REPO_ID, ADAPTER_PATH
# #   5. Recalculate --iters from data_summary.txt
# # ══════════════════════════════════════════════════════════════════════════════

# set -e

# # ──────────────────────────────────────────────────────────────────────────────
# # CONFIG
# # ──────────────────────────────────────────────────────────────────────────────

# MODEL_PATH="./gemma2-mlx"
# DATA_DIR="./data"
# ADAPTER_PATH="./adapters"
# LOG_DIR="./logs"
# HF_REPO_ID="vamsi9/gemma-finetuned"

# mkdir -p "$ADAPTER_PATH"
# mkdir -p "$LOG_DIR"

# LOG_FILE="$LOG_DIR/training.log"

# # ──────────────────────────────────────────────────────────────────────────────
# # READ RECOMMENDED ITERS AND SEQ LENGTH FROM data_summary.txt
# # (prepare_mlx_data.py writes these after seeing actual data)
# # ──────────────────────────────────────────────────────────────────────────────

# SUMMARY_FILE="$DATA_DIR/data_summary.txt"

# if [ -f "$SUMMARY_FILE" ]; then
#     ITERS=$(grep "Recommended --iters" "$SUMMARY_FILE" | grep -oE '[0-9]+' | tail -1)
#     SEQ_LEN=$(grep "Recommended --max-seq-length" "$SUMMARY_FILE" | grep -oE '[0-9]+' | tail -1)
#     echo "Auto-detected from data_summary.txt:"
#     echo "  --iters $ITERS"
#     echo "  --max-seq-length $SEQ_LEN"
# else
#     # Fallback defaults — update manually if data_summary.txt is missing
#     ITERS=6000
#     SEQ_LEN=512
#     echo "data_summary.txt not found — using defaults: iters=$ITERS seq_len=$SEQ_LEN"
# fi

# # ──────────────────────────────────────────────────────────────────────────────
# # DETECT RESUME
# # ──────────────────────────────────────────────────────────────────────────────

# RESUME_FLAG=""
# if [ -f "$ADAPTER_PATH/adapters.safetensors" ]; then
#     echo "Adapter found — resuming from $ADAPTER_PATH"
#     RESUME_FLAG="--resume-adapter-file $ADAPTER_PATH/adapters.safetensors"
# else
#     echo "No adapter found — starting fresh"
# fi

# # ──────────────────────────────────────────────────────────────────────────────
# # LOG HEADER
# # ──────────────────────────────────────────────────────────────────────────────

# echo "════════════════════════════════════════" | tee -a "$LOG_FILE"
# echo "  Emotion-Aware Empathetic Chat - MLX"   | tee -a "$LOG_FILE"
# echo "  Started: $(date)"                       | tee -a "$LOG_FILE"
# echo "  Model: $MODEL_PATH"                     | tee -a "$LOG_FILE"
# echo "  Iters: $ITERS"                          | tee -a "$LOG_FILE"
# echo "  Max seq length: $SEQ_LEN"              | tee -a "$LOG_FILE"
# echo "════════════════════════════════════════" | tee -a "$LOG_FILE"

# # ──────────────────────────────────────────────────────────────────────────────
# # TRAIN
# #
# # Key args:
# #   --num-layers 16          → LoRA applied to 16 transformer layers
# #   --batch-size 4           → safe for 26GB M4 Pro unified memory
# #   --grad-accumulation-steps 8 → effective batch = 32
# #   --iters                  → auto-calculated from data_summary.txt (3 epochs)
# #   --max-seq-length         → auto-calculated from data_summary.txt
# #   --grad-checkpoint        → reduces activation memory
# #   --steps-per-report 100   → log train loss every 100 steps
# #   --steps-per-eval 500     → run validation every 500 steps
# #   --save-every 500         → save adapter checkpoint every 500 steps
# #
# # FORMAT NOTE:
# #   Data is in {"messages": [...]} format (from prepare_mlx_data.py).
# #   MLX-LM automatically applies the Gemma chat template and masks
# #   the user turn — no --mask-prompt flag needed.
# #   This ensures training and inference use the same exact token format.
# # ──────────────────────────────────────────────────────────────────────────────

# mlx_lm.lora \
#     --model "$MODEL_PATH" \
#     --train \
#     --data "$DATA_DIR" \
#     --batch-size 2 \
#     --grad-accumulation-steps 16 \
#     --num-layers 16 \
#     --iters "$ITERS" \
#     --learning-rate 1e-4 \
#     --max-seq-length "$SEQ_LEN" \
#     --grad-checkpoint \
#     --steps-per-report 100 \
#     --steps-per-eval 500 \
#     --val-batches 25 \
#     --save-every 500 \
#     --adapter-path "$ADAPTER_PATH" \
#     $RESUME_FLAG \
#     2>&1 | tee -a "$LOG_FILE"

# echo "" | tee -a "$LOG_FILE"
# echo "Training complete: $(date)" | tee -a "$LOG_FILE"

# # ──────────────────────────────────────────────────────────────────────────────
# # PUSH FINAL ADAPTER TO HUGGINGFACE
# # ──────────────────────────────────────────────────────────────────────────────

# echo "Pushing final adapter to HuggingFace..."
# python - <<EOF
# from huggingface_hub import upload_folder
# upload_folder(
#     folder_path="$ADAPTER_PATH",
#     repo_id="$HF_REPO_ID",
#     repo_type="model",
#     commit_message="final adapter — mlx training complete",
# )
# print("Pushed to HuggingFace ✅")
# EOF

#!/bin/bash
# ══════════════════════════════════════════════════════════════════════════════
# train_mlx.sh — MLX LoRA fine-tuning for Mistral-7B-Instruct-v0.3 on Apple Silicon
#
# FULL SETUP (run once, in order):
#   pip install mlx-lm huggingface_hub datasets transformers torch
#   python -m mlx_lm.convert \
#       --hf-path mistralai/Mistral-7B-Instruct-v0.3 \
#       --mlx-path ./mistral-mlx \
#       --dtype bfloat16
#   python register_tokens.py          ← registers GoEmotions tokens
#   python clean_and_prepare_data.py   ← downloads HF dataset, labels, saves parquets
#   python prepare_mlx_data.py         ← creates JSONL, prints recommended --iters
#
# TRAIN:
#   chmod +x train_mlx.sh && ./train_mlx.sh
#
# MONITOR (second terminal while training runs):
#   python monitor.py
#
# RESUME (stop and restart anytime):
#   Just run ./train_mlx.sh again — auto-detects adapter checkpoint
#
# FOR OTHER MODELS (Gemma, Llama):
#   1. Convert the model to MLX format (mlx_lm.convert)
#   2. Run register_tokens.py pointing to the new model path
#   3. Run prepare_mlx_data.py (same ./data_raw/ parquets — same split)
#   4. Copy this file, update MODEL_PATH, HF_REPO_ID, ADAPTER_PATH
#   5. Recalculate --iters from data_summary.txt
# ══════════════════════════════════════════════════════════════════════════════

# set -e

# # ──────────────────────────────────────────────────────────────────────────────
# # CONFIG
# # ──────────────────────────────────────────────────────────────────────────────

# MODEL_PATH="./mistral-mlx"
# DATA_DIR="./data"
# ADAPTER_PATH="./adapters"
# LOG_DIR="./logs"
# HF_REPO_ID="vamsi9/mistral-finetuned"

# mkdir -p "$ADAPTER_PATH"
# mkdir -p "$LOG_DIR"

# LOG_FILE="$LOG_DIR/training.log"

# # ──────────────────────────────────────────────────────────────────────────────
# # READ RECOMMENDED ITERS AND SEQ LENGTH FROM data_summary.txt
# # (prepare_mlx_data.py writes these after seeing actual data)
# # ──────────────────────────────────────────────────────────────────────────────

# SUMMARY_FILE="$DATA_DIR/data_summary.txt"

# if [ -f "$SUMMARY_FILE" ]; then
#     ITERS=$(grep "Recommended --iters" "$SUMMARY_FILE" | grep -oE '[0-9]+' | tail -1)
#     SEQ_LEN=$(grep "Recommended --max-seq-length" "$SUMMARY_FILE" | grep -oE '[0-9]+' | tail -1)
#     echo "Auto-detected from data_summary.txt:"
#     echo "  --iters $ITERS"
#     echo "  --max-seq-length $SEQ_LEN"
# else
#     # Fallback defaults — update manually if data_summary.txt is missing
#     ITERS=6000
#     SEQ_LEN=512
#     echo "data_summary.txt not found — using defaults: iters=$ITERS seq_len=$SEQ_LEN"
# fi

# # ──────────────────────────────────────────────────────────────────────────────
# # DETECT RESUME
# # ──────────────────────────────────────────────────────────────────────────────

# RESUME_FLAG=""
# if [ -f "$ADAPTER_PATH/adapters.safetensors" ]; then
#     echo "Adapter found — resuming from $ADAPTER_PATH"
#     RESUME_FLAG="--resume-adapter-file $ADAPTER_PATH/adapters.safetensors"
# else
#     echo "No adapter found — starting fresh"
# fi

# # ──────────────────────────────────────────────────────────────────────────────
# # LOG HEADER
# # ──────────────────────────────────────────────────────────────────────────────

# echo "════════════════════════════════════════" | tee -a "$LOG_FILE"
# echo "  Emotion-Aware Empathetic Chat - MLX"   | tee -a "$LOG_FILE"
# echo "  Model: Mistral-7B-Instruct-v0.3"       | tee -a "$LOG_FILE"
# echo "  Started: $(date)"                       | tee -a "$LOG_FILE"
# echo "  Model path: $MODEL_PATH"                | tee -a "$LOG_FILE"
# echo "  Iters: $ITERS"                          | tee -a "$LOG_FILE"
# echo "  Max seq length: $SEQ_LEN"              | tee -a "$LOG_FILE"
# echo "════════════════════════════════════════" | tee -a "$LOG_FILE"

# # ──────────────────────────────────────────────────────────────────────────────
# # TRAIN
# #
# # Key args:
# #   --num-layers 16          → LoRA applied to 16 of Mistral's 32 transformer layers
# #   --batch-size 2           → safe for 24GB M4 Pro unified memory
# #   --grad-accumulation-steps 16 → effective batch = 32
# #   --iters                  → auto-calculated from data_summary.txt (3 epochs)
# #   --max-seq-length         → auto-calculated from data_summary.txt
# #   --grad-checkpoint        → reduces activation memory
# #   --steps-per-report 100   → log train loss every 100 steps
# #   --steps-per-eval 500     → run validation every 500 steps
# #   --save-every 500         → save adapter checkpoint every 500 steps
# #
# # FORMAT NOTE:
# #   Data is in {"prompt": "...", "completion": "..."} format (from prepare_mlx_data.py).
# #   MLX-LM masks the prompt tokens so loss is only computed on the completion.
# #   This ensures training and inference use the same exact token format.
# # ──────────────────────────────────────────────────────────────────────────────

# mlx_lm.lora \
#     --model "$MODEL_PATH" \
#     --train \
#     --data "$DATA_DIR" \
#     --batch-size 2 \
#     --grad-accumulation-steps 16 \
#     --num-layers 16 \
#     --iters "$ITERS" \
#     --learning-rate 1e-4 \
#     --max-seq-length "$SEQ_LEN" \
#     --steps-per-report 100 \
#     --steps-per-eval 500 \
#     --val-batches 25 \
#     --save-every 500 \
#     --adapter-path "$ADAPTER_PATH" \
#     $RESUME_FLAG \
#     2>&1 | tee -a "$LOG_FILE"

# echo "" | tee -a "$LOG_FILE"
# echo "Training complete: $(date)" | tee -a "$LOG_FILE"

# # ──────────────────────────────────────────────────────────────────────────────
# # PUSH FINAL ADAPTER TO HUGGINGFACE
# # ──────────────────────────────────────────────────────────────────────────────

# echo "Pushing final adapter to HuggingFace..."
# python - <<EOF
# from huggingface_hub import upload_folder
# upload_folder(
#     folder_path="$ADAPTER_PATH",
#     repo_id="$HF_REPO_ID",
#     repo_type="model",
#     commit_message="final adapter — mistral mlx training complete",
# )
# print("Pushed to HuggingFace ✅")
# EOF

#!/bin/bash
# ══════════════════════════════════════════════════════════════════════════════
# train_mlx.sh — MLX LoRA fine-tuning for Mistral-7B-Instruct-v0.3
#
# V2 CHANGES vs V1:
#   --mask-prompt         → loss only on completion, kills hallucinations
#   batch 1 / accum 32    → effective batch 32, half the activation memory
#   cosine LR + warmup    → no more gradient spikes like iter-200 explosion
#   1e-5 peak LR          → 10x lower than V1, stable on small dataset
#   response_emotions     → now in completion (model predicts, not reads)
#
# SETUP (run once in order):
#   python register_tokens.py
#   mlx_lm.convert --hf-path ./mistral-hf --mlx-path ./mistral-mlx --dtype bfloat16 --q-bits 4
#   python patch_embeddings.py
#   python clean_and_prepare_data.py
#   python prepare_mlx_data.py
#   ./train_mlx.sh
# ══════════════════════════════════════════════════════════════════════════════

set -e

# ──────────────────────────────────────────────────────────────────────────────
# CONFIG
# ──────────────────────────────────────────────────────────────────────────────

MODEL_PATH="./mistral-mlx"
DATA_DIR="./data"
ADAPTER_PATH="./adapters"
LOG_DIR="./logs"
HF_REPO_ID="vamsi9/mistral-finetuned"

mkdir -p "$ADAPTER_PATH" "$LOG_DIR"
LOG_FILE="$LOG_DIR/training.log"

# ──────────────────────────────────────────────────────────────────────────────
# READ ITERS AND SEQ LENGTH FROM data_summary.txt
# ──────────────────────────────────────────────────────────────────────────────

SUMMARY_FILE="$DATA_DIR/data_summary.txt"

if [ -f "$SUMMARY_FILE" ]; then
    ITERS=$(grep "Recommended --iters" "$SUMMARY_FILE" | grep -oE '[0-9]+' | tail -1)
    SEQ_LEN=$(grep "Recommended --max-seq-length" "$SUMMARY_FILE" | grep -oE '[0-9]+' | tail -1)
    echo "Auto-detected from data_summary.txt:"
    echo "  --iters $ITERS"
    echo "  --max-seq-length $SEQ_LEN"
else
    ITERS=2162
    SEQ_LEN=512
    echo "data_summary.txt not found — using defaults: iters=$ITERS seq_len=$SEQ_LEN"
fi

# ──────────────────────────────────────────────────────────────────────────────
# WRITE INLINE CONFIG
# Config is written here so everything stays in one file.
# Cosine decay: warmup 200 steps from 1e-6 → 1e-5, then decay back to 1e-6.
# This eliminates the iter-200 gradient spike seen in V1 (which used fixed 1e-4).
# ──────────────────────────────────────────────────────────────────────────────

CONFIG_FILE="./lora_config_runtime.yaml"

cat > "$CONFIG_FILE" << EOF
model: $MODEL_PATH
data: $DATA_DIR
adapter_path: $ADAPTER_PATH

train: true
iters: $ITERS
batch_size: 1
grad_accumulation_steps: 32
grad_checkpoint: true
num_layers: 16
max_seq_length: $SEQ_LEN

# This is the PEAK learning rate the scheduler will target
learning_rate: 1.0e-05

lr_schedule:
  name: cosine_decay
  warmup: 200
  warmup_init: 1.0e-06
  # Ensure these are passed as a simple list: [decay_steps, end_lr]
  arguments: [1.0e-05, $ITERS, 1.0e-06]

steps_per_report: 50
steps_per_eval: 500
val_batches: 25
save_every: 500
EOF

echo "Runtime config written → $CONFIG_FILE"

# ──────────────────────────────────────────────────────────────────────────────
# DETECT RESUME
# ──────────────────────────────────────────────────────────────────────────────

RESUME_FLAG=""
if [ -f "$ADAPTER_PATH/adapters.safetensors" ]; then
    echo "Adapter found — resuming from $ADAPTER_PATH"
    RESUME_FLAG="--resume-adapter-file $ADAPTER_PATH/adapters.safetensors"
else
    echo "No adapter found — starting fresh"
fi

# ──────────────────────────────────────────────────────────────────────────────
# LOG HEADER
# ──────────────────────────────────────────────────────────────────────────────

echo "════════════════════════════════════════" | tee -a "$LOG_FILE"
echo "  Emotion-Aware Empathetic Chat - V2"    | tee -a "$LOG_FILE"
echo "  Model: Mistral-7B-Instruct-v0.3"       | tee -a "$LOG_FILE"
echo "  Started: $(date)"                       | tee -a "$LOG_FILE"
echo "  Iters: $ITERS  SeqLen: $SEQ_LEN"       | tee -a "$LOG_FILE"
echo "  LR: cosine 1e-6→1e-5→1e-6 (200 warmup)" | tee -a "$LOG_FILE"
echo "  Batch: 1 × accum 32 = effective 32"    | tee -a "$LOG_FILE"
echo "════════════════════════════════════════" | tee -a "$LOG_FILE"

# ──────────────────────────────────────────────────────────────────────────────
# TRAIN
#
# --mask-prompt   → CRITICAL: loss only computed on completion tokens.
#                   Without this, model memorises "Situation:", "User:", etc.
#                   causing "mama_Userotionation" style hallucinations.
#
# --config        → loads cosine LR schedule (can't be passed as CLI flags)
#
# batch_size 1    → with 512 seq_len + 24GB - macOS overhead (~13GB free),
#   + accum 32      batch 1 is the safe ceiling. Accum keeps effective batch=32.
#
# num_layers 16   → LoRA on 16 of 32 Mistral layers. Safe memory choice.
#                   (32 layers + 512 seq + grad_checkpoint → ~11GB activation)
# ──────────────────────────────────────────────────────────────────────────────

mlx_lm.lora \
    --config "$CONFIG_FILE" \
    --mask-prompt \
    $RESUME_FLAG \
    2>&1 | tee -a "$LOG_FILE"

echo "" | tee -a "$LOG_FILE"
echo "Training complete: $(date)" | tee -a "$LOG_FILE"

# ──────────────────────────────────────────────────────────────────────────────
# PUSH TO HUGGINGFACE
# ──────────────────────────────────────────────────────────────────────────────

echo "Pushing adapter to HuggingFace..."
python - << EOF
from huggingface_hub import HfApi, create_repo
api = HfApi()
try:
    create_repo("$HF_REPO_ID", repo_type="model", private=True, exist_ok=True)
except:
    pass
api.upload_folder(
    folder_path="$ADAPTER_PATH",
    repo_id="$HF_REPO_ID",
    repo_type="model",
    commit_message="v2 adapter — cosine LR, mask-prompt, autonomous emotion",
)
print("Pushed to HuggingFace ✅")
EOF