"""
gradio_inference.py  —  Gradio 6.10.0
Empathetic Mistral-7B LoRA  x  SamLowe Emotion Detector
    python gradio_inference.py
"""

import re
import traceback
import torch
import gradio as gr
from transformers import pipeline as hf_pipeline
from mlx_lm import load, generate
from mlx_lm.sample_utils import make_sampler

# ──────────────────────────────────────────────────────────
# CONFIG
# ──────────────────────────────────────────────────────────
MODEL_PATH   = "./mistral-mlx"
ADAPTER_PATH = "./adapters"
MAX_HISTORY  = 10

EMOTION_TAG_RE = re.compile(r"<[\w]+:[\w]+>")
COMMA_RE       = re.compile(r"_comma_", re.IGNORECASE)

# ──────────────────────────────────────────────────────────
# LOAD MODELS
# ──────────────────────────────────────────────────────────
print("Loading Mistral + LoRA weights...")
model, tokenizer = load(MODEL_PATH, adapter_path=ADAPTER_PATH)
print("Mistral + LoRA ready")

print("Loading SamLowe emotion classifier...")
_device = "mps" if torch.backends.mps.is_available() else "cpu"
emotion_clf = hf_pipeline(
    "text-classification",
    model="SamLowe/roberta-base-go_emotions",
    top_k=None,
    device=_device,
    truncation=True,
    max_length=512,
)
print(f"Emotion classifier ready ({_device.upper()})")


# ──────────────────────────────────────────────────────────
# HELPERS
# ──────────────────────────────────────────────────────────
def score_to_intensity(score: float) -> str:
    if score >= 0.60:   return "high"
    elif score >= 0.30: return "mid"
    else:               return "low"


def get_emotion_signal(text: str, top_k: int = 3) -> str:
    results = emotion_clf(text[:512])[0]
    top     = sorted(results, key=lambda x: x["score"], reverse=True)[:top_k]
    signal  = " ".join(f"<{r['label']}:{score_to_intensity(r['score'])}>" for r in top)
    return signal if signal else "<neutral:low>"


def clean_output(raw: str) -> str:
    text = EMOTION_TAG_RE.sub("", raw)
    text = COMMA_RE.sub(",", text)
    text = text.replace("</s>", "").strip()
    return re.sub(r"\s{2,}", " ", text)


def extract_tags(raw: str) -> str:
    tags = EMOTION_TAG_RE.findall(raw)
    return " ".join(tags) if tags else "none predicted"


# ──────────────────────────────────────────────────────────
# INFERENCE
# ──────────────────────────────────────────────────────────
def build_prompt(situation, history, user_msg, user_ems):
    prompt = f"Situation: {situation}\n"
    for turn in history:
        prompt += f"User Emotion: {turn['user_emotions']}\n"
        prompt += f"User: {turn['user']}\n"
        prompt += f"Assistant: {turn['raw_assistant']}\n"
    prompt += f"User Emotion: {user_ems}\n"
    prompt += f"User: {user_msg}\n"
    prompt += "Assistant:"
    return prompt


def run_inference(user_msg, situation, history, temperature, max_tokens):
    user_ems = get_emotion_signal(user_msg)
    prompt   = build_prompt(situation, history, user_msg, user_ems)

    raw = generate(
        model, tokenizer,
        prompt=prompt,
        max_tokens=max_tokens,
        sampler=make_sampler(temp=temperature, top_p=0.75),
        verbose=False,
    ).strip().replace("</s>", "")

    if "i am an ai" in raw.lower() or "i'm an ai" in raw.lower():
        raw = generate(
            model, tokenizer,
            prompt=prompt,
            max_tokens=max_tokens,
            sampler=make_sampler(temp=max(0.05, temperature - 0.15), top_p=0.85),
            verbose=False,
        ).strip().replace("</s>", "")

    return user_ems, extract_tags(raw), clean_output(raw), raw


# ──────────────────────────────────────────────────────────
# GRADIO CALLBACKS
# ──────────────────────────────────────────────────────────
def chat(user_msg, chat_history, internal_history, situation,
         temperature, max_tokens, show_debug):

    chat_history     = list(chat_history or [])
    internal_history = list(internal_history or [])

    if not (user_msg or "").strip():
        return chat_history, internal_history, "", "", ""

    situation = (situation or "").strip() or "General conversation"

    try:
        user_ems, pred_tags, clean_text, raw = run_inference(
            user_msg, situation, internal_history, temperature, max_tokens
        )
    except Exception:
        err = traceback.format_exc()
        print(err)
        chat_history.append({"role": "user",      "content": user_msg})
        chat_history.append({"role": "assistant", "content": f"Internal error:\n{err}"})
        return chat_history, internal_history, "ERROR", "ERROR", err

    chat_history.append({"role": "user",      "content": user_msg})
    chat_history.append({"role": "assistant", "content": clean_text})

    internal_history.append({
        "user_emotions":  user_ems,
        "user":           user_msg,
        "raw_assistant":  raw,
    })
    if len(internal_history) > MAX_HISTORY:
        internal_history.pop(0)

    return chat_history, internal_history, user_ems, pred_tags, (raw if show_debug else "")


def reset_session():
    return [], [], "", "", ""


# ──────────────────────────────────────────────────────────
# UI
# ──────────────────────────────────────────────────────────
THEME = gr.themes.Soft(
    primary_hue="violet",
    secondary_hue="slate",
    neutral_hue="slate",
    font=gr.themes.GoogleFont("Inter"),
)

with gr.Blocks(title="Empathetic Mistral LoRA Inference") as demo:

    gr.Markdown(
        "# Empathetic Mistral · LoRA Inference\n"
        "**Mistral-7B-Instruct-v0.3** fine-tuned on *Empathetic Dialogues* "
        "· Emotion detection by **SamLowe/roberta-base-go_emotions**"
    )

    internal_history_state = gr.State([])

    with gr.Row():

        with gr.Column(scale=1, min_width=300):

            gr.Markdown("### Session Setup")
            situation_box = gr.Textbox(
                label="Situation / Context",
                placeholder="e.g. I forgot my best friend's birthday...",
                lines=3,
            )

            with gr.Accordion("Generation Settings", open=False):
                temp_slider = gr.Slider(
                    minimum=0.05, maximum=1.2, value=0.4, step=0.05,
                    label="Temperature",
                    info="Lower = more consistent LoRA output",
                )
                tokens_slider = gr.Slider(
                    minimum=50, maximum=400, value=200, step=25,
                    label="Max Tokens",
                )
                debug_toggle = gr.Checkbox(
                    label="Show raw model output (debug)",
                    value=False,
                )

            reset_btn = gr.Button("Reset Session", variant="secondary")

            gr.Markdown("---\n### Emotion Diagnostics")
            user_ems_box = gr.Textbox(
                label="Detected User Emotion",
                interactive=False,
                placeholder="Will appear after first message...",
            )
            # pred_tags_box = gr.Textbox(
            #     label="Model Predicted Tone Tags",
            #     interactive=False,
            #     placeholder="Will appear after first message...",
            # )

            # gr.Markdown("---\n### Raw Output (debug)")
            # debug_box = gr.Textbox(
            #     label="Raw Model Output",
            #     interactive=False,
            #     lines=6,
            #     placeholder="Enable 'Show raw model output' above...",
            # )

        with gr.Column(scale=2):

            chatbot = gr.Chatbot(
                label="Conversation",
                height=520,
                # type="messages",
            )

            with gr.Row():
                msg_box = gr.Textbox(
                    placeholder="Type your message and press Enter...",
                    show_label=False,
                    scale=5,
                    container=False,
                )
                send_btn = gr.Button("Send", variant="primary", scale=1)

    _inputs  = [msg_box, chatbot, internal_history_state,
                situation_box, temp_slider, tokens_slider, debug_toggle]
    _outputs = [chatbot, internal_history_state,
                user_ems_box,
                # pred_tags_box,
                # debug_box
                ]

    send_btn.click(fn=chat, inputs=_inputs, outputs=_outputs).then(
        fn=lambda: gr.update(value=""), outputs=msg_box
    )
    msg_box.submit(fn=chat, inputs=_inputs, outputs=_outputs).then(
        fn=lambda: gr.update(value=""), outputs=msg_box
    )
    reset_btn.click(
        fn=reset_session,
        outputs=[chatbot,
                 internal_history_state,
                 user_ems_box,
                #  pred_tags_box,
                #  debug_box
                 ],
    ).then(fn=lambda: gr.update(value=""), outputs=situation_box)

if __name__ == "__main__":
    demo.launch(
        server_name="0.0.0.0",
        server_port=7860,
        share=False,
        inbrowser=True,
        theme=THEME,
    )