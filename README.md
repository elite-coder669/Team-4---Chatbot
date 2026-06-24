# SoulAI — Emotion-Aware AI Chatbot

![Next.js](https://img.shields.io/badge/Next.js-16-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)
![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688)
![MLX](https://img.shields.io/badge/MLX-Apple%20Silicon-orange)
![Llama](https://img.shields.io/badge/Llama-3.1--8B-9cf)
![Status](https://img.shields.io/badge/status-active-brightgreen)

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

```mermaid
sequenceDiagram
    participant User
    participant Next as Next.js (Vercel)
    participant Clerk
    participant DB as Neon PostgreSQL
    participant Mac as Mac Backend
    
    User->>Next: Types message
    Next->>Clerk: Verify session
    Clerk-->>Next: Authenticated
    Next->>Next: Tag emotion (RoBERTa / fallback)
    Next->>DB: Save to RollingMemory
    Next->>DB: Build context (Rolling → Lookup → Ledger)
    Next->>Mac: POST /chat (emotion + context)
    activate Mac
    Mac->>Mac: Llama-3.1 + LoRA generates reply
    Mac-->>Next: Response text
    deactivate Mac
    Next->>DB: Persist reply + emotion metadata
    Next->>Next: Trigger distillation if threshold met
    Next-->>User: Display reply
```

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

```mermaid
flowchart TD
    subgraph Web["Web Layer (Vercel)"]
        A[Browser] --> B[Next.js]
        B --> C[Clerk Auth]
        C --> D[API Route]
    end
    
    subgraph Services["Services"]
        D --> E[Emotion Tagger]
        D --> F[Memory System]
        D --> G[Model Client]
        E --> H{Available?}
        H -->|Yes| I[SamLowe RoBERTa]
        H -->|No| J[Regex Fallback]
        F --> K[Prisma ORM]
        K --> L[(Neon PostgreSQL)]
    end
    
    subgraph Backend["Mac Backend (Local)"]
        G --> M[Cloudflare Tunnel]
        M --> N[FastAPI]
        N --> O[Celery + Redis]
        O --> P[MLX: Llama-3.1 + LoRA]
    end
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
