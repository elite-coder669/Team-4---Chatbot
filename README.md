# TheCubeFactory — Emotion-Aware AI Chatbot

An empathetic AI chatbot that detects user emotions and responds with context-aware, caring replies. Runs a fine-tuned Llama-3.1-8B model locally on Apple Silicon.

## Stack

**Front-end (deployed to Vercel)**
- Next.js 16 (App Router) / TypeScript / React 19
- Tailwind CSS / shadcn/ui
- Clerk — authentication (email + Google OAuth)
- Prisma ORM + Neon PostgreSQL
- Framer Motion — animations

**Model Backend (runs on local Mac)**
- FastAPI + Uvicorn
- MLX — Apple Silicon ML framework
- Meta-Llama-3.1-8B-Instruct + LoRA adapter (fine-tuned on empathetic dialogues)
- SamLowe RoBERTa — emotion classifier (28 GoEmotions labels)
- Celery + Redis — async inference task queue
- Cloudflare Tunnel — exposes local backend to the internet

## How it works

1. User types a message → emotion is classified (RoBERTa, fallback to keyword matching)
2. Three-tier memory system activates: RollingMemory (raw messages) → LookupMemory (summarized blocks) → LedgerMemory (emotional trend tracking)
3. A context-aware prompt is built — the AI knows the user's emotional history and current state
4. Llama-3.1 with LoRA generates an empathetic response
5. Response is persisted alongside emotion metadata

If the model backend is unavailable (tunnel down, GPU busy), the user still gets a response and their data is safely saved. The front-end is fully isolated from model failures.

## Key features

- Emotion-aware chat — 28 emotion labels mapped to 8 canonical buckets with intensity scores
- Fine-tuned LLM — LoRA adapter trained on facebook/empathetic_dialogues
- Progressive memory distillation — raw chat → summaries → emotional trend ledger
- Adaptive token budget — response length scales with input complexity
- Decoupled architecture — web front-end is always available, model layer is gracefully degraded
- Chat history with multi-session support

## Architecture

```
Browser → Next.js (Vercel) → Clerk Auth → API Route
  ├── Emotion Tagger → SamLowe RoBERTa API (fallback: regex)
  ├── Memory System → Prisma → Neon PostgreSQL
  └── Model Client → Cloudflare Tunnel → Mac Backend
                                         ├── FastAPI
                                         ├── Celery + Redis
                                         └── MLX (Llama-3.1 + LoRA)
```

## What this demonstrates

- Full-stack AI product architecture (web + ML serving)
- LLM fine-tuning pipeline (LoRA on Llama-3.1)
- Apple Silicon ML deployment (MLX framework)
- Asynchronous task queues for GPU workloads
- Graceful degradation design for AI services
- Emotion classification and memory systems
- Next.js App Router with server/client component patterns

## Run locally

```bash
# Front-end
cd chatbot
npm install
npx prisma generate
npm run dev

# Model backend (Mac with Apple Silicon)
cd Model
pip install -r requirements.txt
python download.py
bash start.sh
```
