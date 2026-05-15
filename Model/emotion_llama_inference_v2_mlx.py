# ── Install once in terminal ───────────────────────────────────────────────────
# pip install mlx-lm transformers torch
# (torch is only for the small RoBERTa emotion classifier — not used for LLaMA)
# ──────────────────────────────────────────────────────────────────────────────

import re
import mlx.core as mx
from mlx_lm import load, generate
from mlx_lm.utils import load as load_tokenizer_only
from transformers import pipeline
from huggingface_hub import login

# ──────────────────────────────────────────────────────────────────────────────
# CONFIG
# ──────────────────────────────────────────────────────────────────────────────

BASE_MODEL  = "meta-llama/Meta-Llama-3.1-8B-Instruct"
ADAPTER_DIR = "emo-llama/emotion-llama-lora"   # must be MLX-converted LoRA
                                                # see note at bottom if unsure

login(token=HF_TOKEN)

# ──────────────────────────────────────────────────────────────────────────────
# LOAD MODELS
# ──────────────────────────────────────────────────────────────────────────────
print("🤖 Loading emotion classifier (RoBERTa, CPU)...")
emotion_clf = pipeline(
    "text-classification",
    model="SamLowe/roberta-base-go_emotions",
    top_k=None,
    device=-1,          # CPU — fast enough, tiny model
    truncation=True,
    max_length=512,
)

print("🤖 Loading LLaMA + LoRA via MLX (Apple Silicon)...")
# mlx_lm.load handles:
#   • lazy weight loading onto the unified memory (no VRAM split)
#   • adapter_path merges the LoRA weights at load time
#   • no BitsAndBytes needed — use mlx_lm quantize CLI separately if needed
model, tokenizer = load(
    BASE_MODEL,
    adapter_path=ADAPTER_DIR,      # remove if adapter not yet MLX-converted
    # tokenizer_config={"trust_remote_code": True},  # uncomment if needed
)

# mlx_lm uses its own generate() — no model.generate(), no .to(device)
print("✅ All weights loaded!\n")


# ──────────────────────────────────────────────────────────────────────────────
# HELPERS
# ──────────────────────────────────────────────────────────────────────────────
def score_to_intensity(score: float) -> str:
    if score >= 0.60:   return "high"
    elif score >= 0.30: return "mid"
    else:               return "low"


def get_user_emotion_signal(text: str) -> str:
    results = emotion_clf(text[:512])[0]
    top = sorted(results, key=lambda x: x["score"], reverse=True)[:3]
    signal = " ".join(f"<{r['label']}:{score_to_intensity(r['score'])}>" for r in top)
    return signal if signal else "<neutral:low>"


def get_max_tokens(user_message: str) -> int:
    """Scale reply budget to input length — stops 'hi' getting a paragraph."""
    words = len(user_message.split())
    if words <= 4:    return 35
    elif words <= 15: return 70
    elif words <= 35: return 110
    else:             return 160


def is_opening_message(user_message: str, history: list) -> bool:
    if history:
        return False
    greetings = {"hi", "hello", "hey", "hiya", "sup", "yo", "what's up", "whats up"}
    cleaned = user_message.strip().lower().rstrip("!.,?:")
    return cleaned in greetings or len(user_message.split()) <= 3


def build_prompt(user_message: str, history: list, current_emotions: str) -> str:
    """
    Build the full prompt string using the tokenizer's chat template.
    mlx_lm's generate() takes a raw string, so we render it here.
    """
    opening = is_opening_message(user_message, history)

    if opening:
        tone_instruction = (
            "The user just said hello. Reply in 1 short warm sentence. "
            "Don't pepper them with questions — just open the door gently."
        )
    else:
        tone_instruction = (
            "Read the conversation to understand what the user is going through — "
            "never ask them to state the situation explicitly. "
            "Match reply length to how much they shared. "
            "Ask at most ONE follow-up question if needed."
        )

    system = (
        "You are a chill, caring AI — not a human, not a therapist. "
        "Think of yourself as a thoughtful companion who genuinely listens. "
        "Tone: warm, real, casual — like texting a friend, but you are clearly an AI. "
        "Never claim personal experiences or feelings ('I went through this too...'). "
        "No emoticons. No bullet points. No repetition. "
        "No hollow affirmations like 'That is great!'. "
        "No roleplay actions. Just honest, grounded replies. "
        + tone_instruction
    )

    messages = [{"role": "system", "content": system}]

    for turn in history[-4:]:
        messages.append({
            "role": "user",
            "content": f"[Emotion: {turn['user_emotions']}]\n{turn['user']}"
        })
        messages.append({"role": "assistant", "content": turn["assistant"]})

    messages.append({
        "role": "user",
        "content": f"[Emotion: {current_emotions}]\n{user_message}"
    })

    # apply_chat_template is available on the tokenizer mlx_lm loads
    prompt_str = tokenizer.apply_chat_template(
        messages,
        tokenize=False,
        add_generation_prompt=True,
    )
    return prompt_str


def guillotine(response: str) -> str:
    """Strip common model artifacts from the output."""
    # Instruction leaks  e.g. [NO_REPEAT...]
    match = re.search(r'(\[[A-Z_]+|\(Please respond)', response)
    if match:
        response = response[:match.start()].strip()

    # Roleplay actions  e.g. *sighs*, clicks End Call
    match = re.search(r'(?i)\b(clicks|taps|presses|sighs|nods)\b|\*.*?\*', response)
    if match:
        response = response[:match.start()].strip()

    # Trim incomplete trailing sentence
    last_punct = re.search(r'[.!?][^.!?]*$', response)
    if last_punct:
        response = response[:last_punct.start() + 1]

    # Strip leaked emotion tags
    response = re.sub(r"<[\w]+:[\w]+>", "", response).strip()
    response = response.replace("_comma_", ",").strip()

    return response


# ──────────────────────────────────────────────────────────────────────────────
# CORE GENERATION  (MLX flavour — no @torch.no_grad, no .to(device))
# ──────────────────────────────────────────────────────────────────────────────
def get_empathetic_response(user_message: str, history: list) -> tuple:
    current_emotions = get_user_emotion_signal(user_message)
    max_tokens       = get_max_tokens(user_message)

    prompt_str = build_prompt(user_message, history, current_emotions)

    # mlx_lm.generate() returns a string directly — no tensor decoding needed
    response = generate(
        model,
        tokenizer,
        prompt=prompt_str,
        max_tokens=max_tokens,
        temp=0.55,              # same as PyTorch version
        top_p=0.92,
        repetition_penalty=1.15,
        verbose=False,          # set True to stream tokens to stdout
    )

    response = guillotine(response)
    return current_emotions, response


# ──────────────────────────────────────────────────────────────────────────────
# CHAT LOOP
# ──────────────────────────────────────────────────────────────────────────────
def start_chat():
    print("\n" + "═" * 64)
    print("  EMPATHY BOT  —  MLX / Apple Silicon build")
    print("  Situation auto-detected from chat")
    print("═" * 64)
    print("  (type 'quit' / 'exit' / 'end' to leave)\n")

    chat_history = []

    while True:
        user_input = input("You: ").strip()

        if not user_input:
            continue

        if user_input.lower() in ("q", "quit", "exit", "end"):
            print("\nTake care. Come back anytime.")
            break

        u_ems, a_text = get_empathetic_response(user_input, chat_history)

        print(f"  [Detected Emotion]: {u_ems}")
        print(f"\nAssistant: {a_text}\n")
        print("─" * 64)

        chat_history.append({
            "user_emotions": u_ems,
            "user":          user_input,
            "assistant":     a_text,
        })

        if len(chat_history) > 4:
            chat_history.pop(0)


if __name__ == "__main__":
    start_chat()