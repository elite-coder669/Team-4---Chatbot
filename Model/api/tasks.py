"""
tasks.py — Celery async inference tasks
Inference engine: Meta-Llama-3.1-8B-Instruct + emotion-llama-lora (MLX)
Mirrors emotion_llama_inference_v2_mlx.py exactly.
"""
import re
from .celery_app import celery_app
from .model_manager import model_manager
from mlx_lm import generate

# ──────────────────────────────────────────────────────────
# HELPERS (ported 1-to-1 from emotion_llama_inference_v2_mlx.py)
# ──────────────────────────────────────────────────────────

def score_to_intensity(score: float) -> str:
    if score >= 0.60:   return "high"
    elif score >= 0.30: return "mid"
    else:               return "low"


def get_user_emotion_signal(text: str) -> str:
    """Call the SamLowe classifier and return a compact emotion tag string."""
    clf = model_manager.get_emotion_clf()
    results = clf(text[:512])[0]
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


def build_prompt(user_message: str, history: list, current_emotions: str, tokenizer) -> str:
    """
    Build the full LLaMA-3.1 chat-template prompt string.
    mlx_lm's generate() takes a raw string, so we use apply_chat_template here.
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
            "content": f"[Emotion: {turn.get('user_emotions', '')}]\n{turn.get('user', '')}"
        })
        # Use 'assistant' key (new format) with fallback to 'raw_assistant' (old format)
        messages.append({
            "role": "assistant",
            "content": turn.get("assistant") or turn.get("raw_assistant", "")
        })

    messages.append({
        "role": "user",
        "content": f"[Emotion: {current_emotions}]\n{user_message}"
    })

    prompt_str = tokenizer.apply_chat_template(
        messages,
        tokenize=False,
        add_generation_prompt=True,
    )
    return prompt_str


def guillotine(response: str) -> str:
    """Strip common model artifacts — instruction leaks, roleplay actions, incomplete sentences."""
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

    # Strip leaked emotion tags and _comma_ artifacts
    response = re.sub(r"<[\w]+:[\w]+>", "", response).strip()
    response = response.replace("_comma_", ",").strip()

    return response


# ──────────────────────────────────────────────────────────
# CELERY TASKS
# ──────────────────────────────────────────────────────────

@celery_app.task(name="api.tasks.run_chat_task")
def run_chat_task(user_msg: str, situation: str, history: list, temperature: float, max_tokens: int, user_ems: str):
    """
    Async Celery task for Llama-3.1 + LoRA inference via MLX.
    
    `user_ems` is pre-computed from the /emotion endpoint upstream.
    `situation` is now embedded into the system prompt via tone_instruction.
    `max_tokens` is optionally overridden by adaptive get_max_tokens().
    """
    model, tokenizer = model_manager.get_mistral()

    # Adaptive token budget overrides fixed max_tokens for short inputs
    adaptive_tokens = get_max_tokens(user_msg)
    final_max_tokens = min(max_tokens, adaptive_tokens) if max_tokens else adaptive_tokens

    prompt_str = build_prompt(user_msg, history, user_ems, tokenizer)
    
    print(f"\n[Model 2: CELERY GENERATION] 🚀 Starting LLM Task! Task ID: {run_chat_task.request.id}")
    print(f"[Model 2: CELERY GENERATION] -> Injected Emotion Tag: {user_ems}")
    print(f"[Model 2: CELERY GENERATION] -> Prompt Size: ~{len(prompt_str.split())} words, Max output tokens: {final_max_tokens}")

    from mlx_lm.sample_utils import make_sampler, make_logits_processors
    sampler = make_sampler(temp=0.40, top_p=0.92)
    logits_processors = make_logits_processors(repetition_penalty=1.15)

    # MLX generate — no .to(device), no tensor decoding, returns string directly
    raw = generate(
        model,
        tokenizer,
        prompt=prompt_str,
        max_tokens=final_max_tokens,
        sampler=sampler,
        logits_processors=logits_processors,
        verbose=False,
    )

    clean_text = guillotine(raw)
    
    print(f"[Model 2: CELERY GENERATION] ✅ Request generated successfully! Extracted Response: '{clean_text[:50]}...'")

    return {
        "user_ems": user_ems,
        "clean_text": clean_text,
        "raw_text": raw,
    }


@celery_app.task(name="api.tasks.run_summarize_task")
def run_summarize_task(messages: list):
    """
    Async Celery task to summarize conversations.
    Replaced buggy BitNet with the already-loaded Llama-3.1 for stability.
    """
    model, tokenizer = model_manager.get_mistral()
    chat_log = "\n".join([f"- {msg}" for msg in messages])
    
    system = "You are a concise expert summarizer. Read the chat log, then provide a 1-paragraph summary capturing the main emotion and topic. Do not reply to the user. ONLY output the summary block."
    
    messages_payload = [
        {"role": "system", "content": system},
        {"role": "user", "content": f"{chat_log}"}
    ]
    prompt_str = tokenizer.apply_chat_template(messages_payload, tokenize=False, add_generation_prompt=True)
    
    print(f"\n[Model 3: SUMMARIZER] 🚀 Starting Llama-3 summarized task formatting {len(messages)} turns...")
    
    from mlx_lm.sample_utils import make_sampler
    sampler = make_sampler(temp=0.25, top_p=0.90)
    
    raw = generate(
        model,
        tokenizer,
        prompt=prompt_str,
        max_tokens=200,
        sampler=sampler,
        verbose=False,
    )
    
    response = raw.strip()
    print(f"[Model 3: SUMMARIZER] ✅ Summary compiled correctly: '{response[:50]}...'")
    
    return {"summary": response}
