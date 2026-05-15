from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict
from celery.result import AsyncResult

from .model_manager import model_manager
from .tasks import run_chat_task, run_summarize_task

app = FastAPI(title="Mac Local Model API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Since you'll use it from the tunnel, allow all or set it up later
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── REQUEST MODELS ──

class EmotionRequest(BaseModel):
    text: str

def score_to_intensity(score: float) -> str:
    if score >= 0.60:   return "high"
    elif score >= 0.30: return "mid"
    else:               return "low"

class ChatRequest(BaseModel):
    user_msg: str
    user_ems: str
    situation: str = "General conversation"
    history: List[Dict[str, str]] = []
    temperature: float = 0.4
    max_tokens: int = 200

class SummarizeRequest(BaseModel):
    messages: List[str]

# ── ROUTES ──

@app.get("/health")
def health():
    return {"status": "ok", "models": model_manager.status()}

@app.post("/unload")
def unload_models():
    model_manager.release_all()
    return {"status": "unloaded_successfully"}

@app.post("/emotion")
def tag_emotion(req: EmotionRequest):
    """
    Synchronous fast route to get emotion tagging.
    """
    clf = model_manager.get_emotion_clf()
    
    print(f"\n[Model 1: EMOTION] 🔍 Classifying text: '{req.text[:60]}...'")
    # Run SamLowe inference natively
    results = clf(req.text[:512])[0]
    
    # Sort and pick top
    top = sorted(results, key=lambda x: x["score"], reverse=True)
    best = top[0]
    
    # Intensity scaling [0,1] -> [1,10]
    intensity = round(1 + best["score"] * 9)
    
    # Also optionally provide the 'gradio' style parsed signal
    tag_signal = " ".join(f"<{r['label']}:{score_to_intensity(r['score'])}>" for r in top[:3])
    
    print(f"[Model 1: EMOTION] ✅ Tagged as: {best['label']} (Intensity: {intensity}/10)")
    return {
        "emotion": best["label"],
        "intensity": intensity,
        "signal": tag_signal,
        "results": top[:3]
    }

@app.post("/chat")
def chat_enqueue(req: ChatRequest):
    """
    Enqueue a background task to generate text via Mistral.
    """
    print(f"\n[API -> CELERY] 📥 Queuing chat generation task: '{req.user_msg[:50]}...'")
    task = run_chat_task.delay(
        req.user_msg, 
        req.situation, 
        req.history, 
        req.temperature, 
        req.max_tokens, 
        req.user_ems
    )
    return {"task_id": task.id}

@app.post("/summarize")
def summarize_enqueue(req: SummarizeRequest):
    """
    Enqueue a background task to generate a summary via BitNet.
    """
    print(f"\n[API -> CELERY] 📥 Queuing BiNet summary task for {len(req.messages)} messages.")
    task = run_summarize_task.delay(req.messages)
    return {"task_id": task.id}

@app.get("/task/{task_id}")
def get_task_status(task_id: str):
    """
    Poll the task status.
    """
    from .celery_app import celery_app
    task_result = celery_app.AsyncResult(task_id)
    
    if task_result.state == 'PENDING':
        return {"status": "pending"}
    elif task_result.state == 'SUCCESS':
        return {"status": "completed", "result": task_result.result}
    elif task_result.state == 'FAILURE':
        return {"status": "failed", "error": str(task_result.info)}
    return {"status": task_result.state}
