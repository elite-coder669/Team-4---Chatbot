# import argparse
# import re
# import torch
# from transformers import pipeline as hf_pipeline
# from mlx_lm import load, generate
# from mlx_lm.sample_utils import make_sampler

# # ──────────────────────────────────────────────────────────────────────────────
# # CONFIG
# # ──────────────────────────────────────────────────────────────────────────────
# MODEL_PATH   = "./mistral-mlx"
# ADAPTER_PATH = "./adapters"

# # Load model with explicit adapter check
# print("Loading Mistral-V2 Empathetic Engine...")
# model, tokenizer = load(MODEL_PATH, adapter_path=ADAPTER_PATH)
# print("Model weights loaded ✅")

# # Emotion Detector
# print("Initialising SamLowe Emotion Detector (MPS)...")
# emotion_clf = hf_pipeline(
#     "text-classification",
#     model="SamLowe/roberta-base-go_emotions",
#     top_k=None,
#     device="mps" if torch.backends.mps.is_available() else "cpu",
#     truncation=True,
#     max_length=512,
# )

# def score_to_intensity(score: float) -> str:
#     if score >= 0.60:   return "high"
#     elif score >= 0.30: return "mid"
#     else:               return "low"

# def get_user_emotion_signal(text: str, top_k: int = 3) -> str:
#     results = emotion_clf(text[:512])[0]
#     top     = sorted(results, key=lambda x: x["score"], reverse=True)[:top_k]
#     # ENSURE it always returns a string, never empty
#     signal = " ".join(f"<{r['label']}:{score_to_intensity(r['score'])}>" for r in top)
#     return signal if signal else "<neutral:low>"

# # ──────────────────────────────────────────────────────────────────────────────
# # IMPROVED INFERENCE LOGIC
# # ──────────────────────────────────────────────────────────────────────────────
# EMOTION_TAG_RE = re.compile(r"<[\w]+:[\w]+>")

# def get_empathetic_response(user_message, history, situation, debug=True):
#     current_emotions = get_user_emotion_signal(user_message)
    
#     # 1. Build a 'Clean' Training-Style Prompt
#     prompt = f"Situation: {situation}\n\n"
    
#     for turn in history:
#         # Re-construct history to look like the training data distribution
#         prompt += f"User Emotion: {turn['user_emotions']}\n"
#         prompt += f"User: {turn['user']}\n"
#         prompt += f"Assistant: {turn['predicted_tone']} {turn['assistant_text']}\n\n"
    
#     # Current Turn
#     prompt += f"User Emotion: {current_emotions}\n"
#     prompt += f"User: {user_message}\n"
#     prompt += f"Assistant: "

#     if debug:
#         print(f"\n--- DEBUG PROMPT ---\n{prompt}\n--------------------\n")

#     raw = generate(
#         model,
#         tokenizer,
#         prompt=prompt,
#         max_tokens=200,
#         # Sampler adjusted for better LoRA token 'hits'
#         sampler=make_sampler(temp=0.4, top_p=0.9),
#         verbose=False,
#     )

#     raw = raw.replace("</s>", "").strip()
    
#     # Split the output
#     tags = EMOTION_TAG_RE.findall(raw)
#     clean_text = EMOTION_TAG_RE.sub("", raw).replace("_comma_", ",").strip()

#     return current_emotions, " ".join(tags), clean_text

# # ──────────────────────────────────────────────────────────────────────────────
# # INTERACTIVE LOOP
# # ──────────────────────────────────────────────────────────────────────────────
# def start_chat():
#     print("\n" + "═" * 64)
#     print("  V2 DEBUG MODE: MULTI-TURN EMPATHY  (Mistral-7B-Instruct-v0.3)")
#     print("═" * 64)

#     situation = input("\nSet the context/situation: ").strip()
#     chat_history = []
    
#     while True:
#         user_input = input("\nYou: ").strip()
#         if user_input.lower() in ("q", "quit", "exit"): break
        
#         # 1. Get Response
#         u_ems, a_tone, a_text = get_empathetic_response(user_input, chat_history, situation)
        
#         # 2. Display
#         print(f"  [Detected User State]: {u_ems}")
#         print(f"  [Model Mental State]: {a_tone if a_tone else '!!! NO TAGS PREDICTED !!!'}")
#         print(f"\nAssistant: {a_text}")
        
#         # 3. Store History correctly
#         chat_history.append({
#             "user_emotions": u_ems,
#             "user": user_input,
#             "predicted_tone": a_tone,
#             "assistant_text": a_text
#         })
        
#         if len(chat_history) > 3: chat_history.pop(0)
#         print("\n" + "─" * 64)

# if __name__ == "__main__":
#     start_chat()

import torch
from transformers import pipeline as hf_pipeline
from mlx_lm import load, generate
from mlx_lm.sample_utils import make_sampler

# ──────────────────────────────────────────────────────────────────────────────
# CONFIG & LOADING
# ──────────────────────────────────────────────────────────────────────────────
MODEL_PATH   = "./mistral-mlx"  #
ADAPTER_PATH = "./adapters"     #

print("Loading Mistral-V2 Raw Engine...")
model, tokenizer = load(MODEL_PATH, adapter_path=ADAPTER_PATH) #
print("Model + LoRA Weights active ✅")

print("Initialising SamLowe Emotion Detector (MPS)...")
emotion_clf = hf_pipeline(
    "text-classification",
    model="SamLowe/roberta-base-go_emotions", #
    top_k=None,
    device="mps" if torch.backends.mps.is_available() else "cpu",
    truncation=True,
    max_length=512,
)

def score_to_intensity(score: float) -> str:
    # Thresholds matched to your cleaning script
    if score >= 0.60:   return "high"
    elif score >= 0.30: return "mid"
    else:               return "low"

def get_user_emotion_signal(text: str) -> str:
    results = emotion_clf(text[:512])[0]
    top     = sorted(results, key=lambda x: x["score"], reverse=True)[:3]
    return " ".join(f"<{r['label']}:{score_to_intensity(r['score'])}>" for r in top) #

# ──────────────────────────────────────────────────────────────────────────────
# RAW MULTI-TURN LOGIC
# ──────────────────────────────────────────────────────────────────────────────

def get_raw_response(user_message, history, situation):
    current_emotions = get_user_emotion_signal(user_message) #
    
    # 1. Start the prompt
    prompt = f"Situation: {situation}\n"
    
    # 2. Add history (Raw format)
    for turn in history:
        prompt += f"User Emotion: {turn['user_emotions']}\n"
        prompt += f"User: {turn['user']}\n"
        prompt += f"Assistant: {turn['raw_assistant']}\n"
    
    # 3. Add current turn - NO SPACE after Assistant:
    prompt += f"User Emotion: {current_emotions}\n"
    prompt += f"User: {user_message}\n"
    prompt += "Assistant:" 

    # 4. Generate RAW output
    # temp=0.1 forces the model to use the high-probability LoRA tokens
    raw_output = generate(
        model,
        tokenizer,
        prompt=prompt,
        max_tokens=200,
        sampler=make_sampler(temp=0.1, top_p=0.9),
        verbose=False,
    )

    # Simple cleanup of Mistral's EOS token only
    return current_emotions, raw_output.strip().replace("</s>", "")

# ──────────────────────────────────────────────────────────────────────────────
# INTERACTIVE CHAT
# ──────────────────────────────────────────────────────────────────────────────

def start_raw_chat():
    print("\n" + "═" * 64)
    print("  V2 RAW INFERENCE: SEEING THE EMOTION TOKENS")
    print("═" * 64)

    sit = input("\nSet the context/situation: ").strip()
    history = []
    
    while True:
        msg = input("\nYou: ").strip()
        if msg.lower() in ("q", "quit", "exit"): break
        
        u_ems, raw_a = get_raw_response(msg, history, sit)
        
        print(f"\n[Detected User Emotion]: {u_ems}")
        print(f"[Raw Model Output]: {raw_a}") # This will show <tag> and text together
        
        # Save to history for logic building
        history.append({
            "user_emotions": u_ems,
            "user": msg,
            "raw_assistant": raw_a
        })
        
        if len(history) > 2: history.pop(0)
        print("\n" + "─" * 64)

if __name__ == "__main__":
    start_raw_chat()