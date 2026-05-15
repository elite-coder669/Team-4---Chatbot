# Developer Documentation
## TheCubeFactory — Empathetic AI Chat System

**Version:** 0.4.0  
**Last Updated:** 2026-04-05  
**Stack:** Next.js 16 · Prisma · PostgreSQL (Neon) · FastAPI · Celery · MLX · Clerk  
**Hardware Target:** Apple Silicon (M-series) for model inference

---

## Table of Contents

1. [System Overview](#1-system-overview)
2. [Repository Structure](#2-repository-structure)
3. [Architecture Diagram](#3-architecture-diagram)
4. [Frontend — Next.js Application](#4-frontend--nextjs-application-chatbot)
5. [Database Layer — Prisma + PostgreSQL](#5-database-layer--prisma--postgresql)
6. [Model Backend — FastAPI + Celery](#6-model-backend--fastapi--celery-modelapi)
7. [Inference Engine — Llama-3.1 + LoRA](#7-inference-engine--llama-31--lora)
8. [Environment Variables Reference](#8-environment-variables-reference)
9. [Local Development Setup](#9-local-development-setup)
10. [Deployment Architecture](#10-deployment-architecture)
11. [Known Constraints and Operational Notes](#11-known-constraints-and-operational-notes)

---

## 1. System Overview

This is a locally-hosted empathetic AI chat application composed of two independent services:

- **Next.js Application** (`chatbot/`): Handles user authentication, session management, the browser-facing UI, PostgreSQL memory persistence, and API routing. Deployable to any cloud host (Vercel, Railway, etc.) or run locally.

- **Model Backend** (`Model/api/`): A locally-running FastAPI server on an Apple Silicon Mac. Hosts the ML inference stack — a fine-tuned Llama-3.1-8B-Instruct model with an emotion-aware LoRA adapter. Exposed to the internet via a Cloudflare Tunnel for remote access.

The two services communicate exclusively through a well-defined HTTP API. Neither service has direct knowledge of the other's internals.

---

## 2. Repository Structure

```
Chatbot/
├── chatbot/                          # Next.js 16 application
│   ├── app/
│   │   ├── api/
│   │   │   ├── chat/message/         # POST /api/chat/message — main chat entry point
│   │   │   └── users/sync/           # POST /api/users/sync — Clerk webhook receiver
│   │   ├── chat/
│   │   │   ├── page.tsx              # /chat route — auth gate + ChatInterface mount
│   │   │   └── chatinterface.tsx     # Client-side chat UI component
│   │   ├── controllers/
│   │   │   └── userController.ts     # Thin controller wrapper for user sync
│   │   ├── lib/
│   │   │   └── prisma.ts             # Prisma client singleton
│   │   └── services/
│   │       └── userService.ts        # syncUserToDB() — Clerk → Postgres upsert
│   ├── services/
│   │   ├── memory_system/
│   │   │   ├── emotionTagger.ts      # SamLowe classifier + keyword fallback
│   │   │   ├── memoryService.ts      # notifyNewMessage() — observer entry point
│   │   │   ├── distillationService.ts# Phase 1 + Phase 2 memory compression pipeline
│   │   │   └── memoryReader.ts       # getUserContext() — AI prompt context builder
│   │   └── model_backend/
│   │       └── client.ts             # Isolated HTTP client for the Model Backend
│   ├── prisma/
│   │   └── schema.prisma             # User, RollingMemory, LookupMemory, LedgerMemory
│   ├── components/ui/                # shadcn/ui component library
│   ├── middleware.ts                 # Clerk route protection
│   └── .env.local                   # Environment variables (not committed)
│
└── Model/                            # Python ML backend (Mac-local)
    ├── api/
    │   ├── main.py                   # FastAPI application — route definitions
    │   ├── tasks.py                  # Celery async inference tasks
    │   ├── model_manager.py          # Singleton model loader + idle TTL unloader
    │   ├── celery_app.py             # Celery + Redis configuration
    │   ├── config.py                 # All path and environment configuration
    │   ├── requirements.txt          # Python dependencies
    │   ├── start.sh                  # Redis + Celery + Uvicorn + Cloudflare startup
    │   └── setup_tunnel.sh           # One-time Cloudflare named tunnel setup
    ├── download.py                   # One-time model download script
    ├── llama-mlx/                    # Llama-3.1-8B model weights (downloaded, not committed)
    └── emotion-llama-lora/           # LoRA adapter weights (downloaded, not committed)
```

---

## 3. Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER BROWSER                            │
│              ChatInterface (chatinterface.tsx)                  │
└────────────────────────────┬────────────────────────────────────┘
                             │ POST /api/chat/message
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                    NEXT.JS APPLICATION                          │
│                    (Vercel / Local)                             │
│                                                                 │
│  ┌──────────────┐   ┌──────────────────────────────────────┐   │
│  │  Clerk Auth  │   │   app/api/chat/message/route.ts       │   │
│  │  middleware  │──▶│   1. Validate user (Clerk)            │   │
│  └──────────────┘   │   2. Upsert User row (Prisma)        │   │
│                     │   3. notifyNewMessage() → memory      │   │
│                     │   4. getUserContext() → AI prompt     │   │
│                     │   5. generateChatResponse() → Model   │   │
│                     └──────────────┬───────────────────────┘   │
│                                    │                            │
│  ┌─────────────────────────────────▼──────────────────────┐    │
│  │              MEMORY SYSTEM SERVICES                     │    │
│  │  emotionTagger → memoryService → distillationService   │    │
│  │                    memoryReader                         │    │
│  └──────────────────────┬──────────────────────────────────┘   │
│                         │                                       │
│  ┌──────────────────────▼──────────────────────────────────┐   │
│  │       PostgreSQL (Neon) via Prisma ORM                  │   │
│  │  User · RollingMemory · LookupMemory · LedgerMemory    │    │
│  └─────────────────────────────────────────────────────────┘   │
└────────────────────────────┬────────────────────────────────────┘
                             │ HTTP via Cloudflare Tunnel
                             │ POST /chat  GET /task/{id}
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│              MODEL BACKEND (Mac Apple Silicon)                  │
│                                                                 │
│  FastAPI (Uvicorn)                                              │
│  ├── POST /chat     → Celery task → run_chat_task()             │
│  ├── POST /emotion  → synchronous SamLowe inference             │
│  ├── POST /summarize → Celery task → run_summarize_task()       │
│  └── GET  /task/{id} → poll Celery result via Redis             │
│                                                                 │
│  Celery Worker (--pool=solo)                                    │
│  └── run_chat_task: Llama-3.1 + emotion-llama-lora (MLX)       │
│                                                                 │
│  Redis (task broker + result backend)                          │
│  ModelManager (singleton, lazy-load, idle TTL GC)             │
└─────────────────────────────────────────────────────────────────┘
```

---

## 4. Frontend — Next.js Application (`chatbot/`)

### 4.1 Authentication Layer (Clerk)

**File:** `middleware.ts`

All routes except `/` are protected by Clerk's `clerkMiddleware`. Any unauthenticated request to `/chat` or any `/api/*` route is automatically redirected to the Clerk sign-in modal.

**Webhook Sync** (`app/api/users/sync/route.ts`): Clerk fires a webhook to `POST /api/users/sync` when a user is created. This writes the user to the Postgres `User` table via `syncUserToDB()`. The chat route contains a secondary upsert as a safety net for webhook delivery delays.

### 4.2 Chat Interface

**File:** `app/chat/chatinterface.tsx`

Client-side React component (`"use client"`) with the following responsibilities:

- Local state: `messages[]`, `input`, `loading`, `currentEmotion`, `currentIntensity`
- Sends messages via `POST /api/chat/message`
- Renders live emotion badge in the header (updates after each AI reply)
- Shows adaptive loading states: the send button expands to a `"Processing..."` indicator during ML inference wait time

The component has no direct knowledge of the Model Backend. It communicates only with the Next.js API route.

### 4.3 API Routes

#### `POST /api/chat/message`

**File:** `app/api/chat/message/route.ts`

The single orchestration entry point for all chat messages.

| Step | Operation | Failure Behaviour |
|------|-----------|-------------------|
| 1 | Clerk `auth()` — validate session | Returns 401 |
| 2 | Parse and validate request body | Returns 400 if empty |
| 3 | `prisma.user.upsert()` — guarantee DB row | Throws if Prisma unreachable |
| 4 | `notifyNewMessage()` — persist + distill | Throws if DB write fails |
| 5 | `getUserContext()` — read prompt context | Safe — returns empty context |
| 6 | `generateChatResponse()` — call Model Backend | **Isolated try/catch** — DB state is preserved on failure |
| 7 | Return `reply` + `memorySnapshot` | Returns 200 if steps 1–5 passed |

Step 6 is independently wrapped. If the Model Backend is unreachable (tunnel restart, GPU timeout, model crash), the route returns a clean 200 with a fallback message. The user's message and emotion data are always persisted regardless of inference success.

#### `POST /api/users/sync`

The Clerk webhook receiver. Calls `syncUserToDB()` to create the Postgres `User` row on account creation.

### 4.4 Memory System Services

All memory services live in `services/memory_system/` and form a processing pipeline on every message.

#### `emotionTagger.ts`

Tags a message with an emotion label and `1–10` intensity score.

- **Primary:** `POST /emotion` on the Model Backend (SamLowe RoBERTa classifier, 3 second timeout)
- **Fallback:** Local keyword/regex heuristic — always available, no ML dependency

28 GoEmotions labels are mapped to 7 canonical buckets: `joy`, `love`, `surprise`, `neutral`, `fear`, `sadness`, `anger`, `disgust`.

#### `memoryService.ts`

The single observer entry point called by the chat route:

```typescript
const { emotion, intensity } = await notifyNewMessage(userId, content)
```

Chains: `tagEmotion` → `RollingMemory.create` → Phase 1 distillation → Phase 2 distillation.

#### `distillationService.ts`

**Phase 1 — Rolling → Lookup** (every 10 messages)

The oldest 10 `RollingMemory` rows are summarized by the BitNet model into a single `LookupMemory` block. The 10 source rows are deleted. Runs in a single Prisma transaction.

**Phase 2 — Lookup → Ledger** (every 5 lookup blocks)

The oldest 5 `LookupMemory` blocks are condensed into the user's single `LedgerMemory` row. Emotion scores are appended to the running `trendSequence[]`. Consumed blocks are deleted. Runs in a single Prisma transaction.

#### `memoryReader.ts`

Reads all three memory tiers in a single parallel `Promise.all` and compiles a `promptSummary` string ready for injection into the AI system prompt.

### 4.5 Model Backend Client

**File:** `services/model_backend/client.ts`

The only file in the Next.js codebase that knows the Model Backend URL. Reads `LOCAL_MODEL_API_URL` from the environment.

- `generateChatResponse()`: POSTs to `/chat`, then polls `/task/{id}` every 2 seconds until completion
- `summarizeText()`: POSTs to `/summarize`, polls for result
- `pollTask()`: Retries on transient network errors instead of failing immediately. Maximum wait: 150 retries × 2 seconds = 5 minutes
- All functions `throw` on unrecoverable failure — handled by the chat route's isolated try/catch

---

## 5. Database Layer — Prisma + PostgreSQL

### 5.1 Schema

```prisma
model User {
  id        String   @id          // Clerk user ID (string format)
  name      String
  email     String   @unique
  password  String?
  rollingMemories RollingMemory[]
  lookupMemories  LookupMemory[]
  ledger          LedgerMemory?
  createdAt DateTime @default(now())
}

model RollingMemory {
  id        String   @id @default(cuid())
  timestamp DateTime @default(now())
  message   String   @db.Text
  emotion   String
  intensity Int
  userId    String
  user      User     @relation(onDelete: Cascade)
}

model LookupMemory {
  id        String   @id @default(cuid())
  userId    String
  startTime DateTime
  endTime   DateTime
  summary   String   @db.Text
  emotion   String
  intensity Int
  user      User     @relation(onDelete: Cascade)
}

model LedgerMemory {
  id            String   @id @default(cuid())
  userId        String   @unique
  lastLookupAt  DateTime @default(now())
  emotions      String[]
  trendSequence Float[]
  updatedAt     DateTime @updatedAt
  user          User     @relation(onDelete: Cascade)
}
```

All child models use `onDelete: Cascade` — deleting a `User` row removes all associated memory data.

### 5.2 Three-Tier Memory Architecture

```
Every message ──▶ RollingMemory    (raw messages, per message)
                        │
                    10 messages
                        ▼
                  LookupMemory     (AI-summarized periods)
                        │
                    5 blocks
                        ▼
                  LedgerMemory     (permanent emotional trend, 1 row per user)
```

This design enables the AI to reference long-term emotional patterns without storing raw message history permanently.

---

## 6. Model Backend — FastAPI + Celery (`Model/api/`)

### 6.1 API Endpoints

| Method | Endpoint | Type | Purpose |
|--------|----------|------|---------|
| `GET` | `/health` | Sync | Returns model load status |
| `POST` | `/emotion` | Sync | SamLowe RoBERTa classification of user text |
| `POST` | `/chat` | Async | Enqueues Llama-3.1 generation task |
| `POST` | `/summarize` | Async | Enqueues BitNet summarization task |
| `GET` | `/task/{task_id}` | Sync | Poll Celery task status |
| `POST` | `/unload` | Sync | Force-release all models from memory |

### 6.2 Model Manager

**File:** `api/model_manager.py`

A thread-safe singleton managing three model instances:

| Model | Framework | Purpose |
|-------|-----------|---------|
| Llama-3.1-8B + emotion-llama-lora | `mlx_lm` | Chat generation |
| SamLowe RoBERTa (GoEmotions 28-label) | `transformers.pipeline` | Emotion classification |
| BitNet 1.58b-large | `AutoModelForCausalLM` (MPS) | Conversation summarization |

**Lazy loading:** No model loads at startup. Each loads on first request targeting it.

**Idle TTL GC:** A background daemon checks every 60 seconds. Any model idle longer than `IDLE_TTL_MINUTES` (default: 10) is released via `gc.collect()` + `torch.mps.empty_cache()`. This returns unified memory to ~200MB during idle periods.

**HuggingFace auth:** `huggingface_hub.login()` is called once during `_init()`. Required for gated Llama-3.1 model access.

### 6.3 Inference Tasks

**File:** `api/tasks.py`

#### `run_chat_task` (Celery task)

1. Retrieves Llama-3.1 from `model_manager.get_mistral()`
2. Calculates adaptive token budget via `get_max_tokens()`
3. Builds chat-template prompt via `tokenizer.apply_chat_template()`
4. Runs `mlx_lm.generate()`: `temp=0.55`, `top_p=0.92`, `repetition_penalty=1.15`
5. Cleans output via `guillotine()`
6. Returns `{ user_ems, clean_text, raw_text }`

#### `run_summarize_task` (Celery task)

Summarizes a list of message strings using BitNet. Returns `{ summary: string }`.

### 6.4 Infrastructure Scripts

**`api/start.sh`**: Starts Redis → Celery worker (`--pool=solo`) → Uvicorn → Cloudflare Quick Tunnel in sequence.

> `--pool=solo` is mandatory on Apple Silicon. The standard `prefork` pool uses `os.fork()` which causes segmentation faults after PyTorch or MLX have initialized Metal GPU contexts.

**`download.py`**: Downloads model weights into `Model/llama-mlx/` and `Model/emotion-llama-lora/` using `huggingface_hub.snapshot_download`. Resumable on interruption.

---

## 7. Inference Engine — Llama-3.1 + LoRA

### 7.1 Prompt Construction

Uses `tokenizer.apply_chat_template()` to render a LLaMA-3.1 Instruct chat-format prompt.

**System prompt constraints:**
- AI is a "chill, caring companion" — explicitly not a human and not a therapist
- No personal experience claims, no emoticons, no bullet points, no hollow affirmations, no roleplay actions
- On greeting / short opening: single warm sentence, no questions
- On ongoing conversation: matches reply length to input depth, asks at most one follow-up question

**Emotion embedding per turn:**
```
[Emotion: <joy:high> <excitement:mid>]
{user message}
```

### 7.2 Output Cleaning (`guillotine()`)

Strips generation artifacts in this order:
1. Instruction leaks — `[NO_REPEAT...]`, `(Please respond...)`
2. Roleplay actions — `*sighs*`, `clicks End Call`, etc.
3. Incomplete trailing sentence — truncated at last punctuation mark
4. Leaked emotion tags — `<label:intensity>` patterns removed
5. `_comma_` artifacts — replaced with `,`

### 7.3 Adaptive Token Budget

| Input word count | Max output tokens |
|-----------------|-------------------|
| ≤ 4 | 35 |
| 5–15 | 70 |
| 16–35 | 110 |
| > 35 | 160 |

Final limit: `min(frontend_max_tokens, adaptive_budget)`.

---

## 8. Environment Variables Reference

### Next.js (`chatbot/.env.local`)

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | ✅ | Clerk public key |
| `CLERK_SECRET_KEY` | ✅ | Clerk secret key (server-side only) |
| `DATABASE_URL` | ✅ | Neon PostgreSQL connection string |
| `LOCAL_MODEL_API_URL` | ✅ | Cloudflare Tunnel URL. Update after every Quick Tunnel restart. |
| `HUGGINGFACE_TOKEN` | ✅ | HF token for gated model access |

### Python Model Backend (shell environment)

| Variable | Required | Description |
|----------|----------|-------------|
| `HUGGINGFACE_TOKEN` | ✅ | Must be exported in shell before `start.sh` |
| `BASE_MODEL` | Optional | Model path override. Default: `./llama-mlx` |
| `ADAPTER_PATH` | Optional | Adapter path override. Default: `./emotion-llama-lora` |
| `IDLE_TTL_MINUTES` | Optional | Minutes before idle model unload. Default: `10` |
| `REDIS_URL` | Optional | Redis connection string. Default: `redis://localhost:6379/0` |

---

## 9. Local Development Setup

### Prerequisites

- Node.js 18+, npm
- Python 3.12
- Redis — `brew install redis`
- cloudflared — `brew install cloudflare/cloudflare/cloudflared`
- Apple Silicon Mac (M1 or later) for model inference

### Step 1 — Install frontend dependencies

```bash
cd chatbot
npm install
```

### Step 2 — Configure environment

Fill in `chatbot/.env.local` with Clerk keys and `DATABASE_URL`. Leave `LOCAL_MODEL_API_URL` until the Model Backend is running.

### Step 3 — Push database schema

```bash
cd chatbot
npx prisma generate
npx prisma db push
```

### Step 4 — Download models (one-time, approximately 16 GB total)

```bash
export HUGGINGFACE_TOKEN="your_token_here"

cd Model
python -m venv .venv
source .venv/bin/activate
pip install -r api/requirements.txt

python download.py   # resumable — safe to interrupt and re-run
```

### Step 5 — Start the Model Backend

```bash
export HUGGINGFACE_TOKEN="your_token_here"
cd Model/api
bash start.sh
```

Copy the printed `*.trycloudflare.com` URL into `chatbot/.env.local` as `LOCAL_MODEL_API_URL`.

### Step 6 — Start the Next.js application

```bash
cd chatbot
npm run dev
```

Open `http://localhost:3000`.

---

## 10. Deployment Architecture

```
                         Internet
                            │
           ┌────────────────┼──────────────────┐
           │                │                  │
     User Browser     Vercel / Cloud       Cloudflare
                       Next.js App           Network
                            │                  │
                            │◄─────────────────┤ Tunnel (outbound only)
                            │                  │
                     Neon PostgreSQL      Mac (local)
                                           FastAPI :8000
                                           Celery Worker
                                           Redis :6379
```

The Model Backend requires no static IP or open inbound ports. The Cloudflare Tunnel establishes an outbound-only persistent connection. Traffic from the internet reaches the Mac through this tunnel.

**Quick Tunnels** generate a new random subdomain on each restart. `LOCAL_MODEL_API_URL` must be updated after every restart. For a persistent subdomain, use a Named Tunnel via `setup_tunnel.sh`.

---

## 11. Known Constraints and Operational Notes

**Celery pool must be `--pool=solo` on Apple Silicon.**
The standard `prefork` pool uses `os.fork()`, which causes segmentation faults once PyTorch or MLX have initialized Metal GPU contexts. The `solo` pool runs tasks in-process and sequentially. This limits concurrent inference to one request at a time, which is appropriate for single-user or low-concurrency deployments.

**First request after startup is slow.**
The `ModelManager` is lazy-loading. The first `/chat` request triggers the full 16 GB model load into unified memory — approximately 30–90 seconds depending on storage read speed. All subsequent requests are fast. Poll `GET /health` to confirm the model has been loaded before presenting the interface.

**`LOCAL_MODEL_API_URL` must be updated after every Quick Tunnel restart.**
This is a limitation of the free `trycloudflare.com` service. For a stable URL, configure a Named Tunnel.

**`prisma.user.upsert()` runs on every chat request.**  
For established users this is a fast no-op (`ON CONFLICT DO NOTHING`). It exists as a guarantee that the foreign key constraint on `RollingMemory` can never be violated by a delayed or failed Clerk webhook delivery.

**Distillation phases run synchronously within the chat request cycle.**  
`distillRollingToLookup` and `distillLookupToLedger` are awaited inline. They only execute when their respective thresholds are crossed (message 10, 20, ... and block 5, 10, ...), so the latency impact is infrequent. Distillation errors are caught and logged without blocking the response.

**BitNet summarizer uses PyTorch + MPS, not MLX.**  
The BitNet model loads via `AutoModelForCausalLM` (Hugging Face Transformers) and runs on the MPS backend. It is architecturally separate from the MLX inference stack used for Llama-3.1. Both can be resident in memory simultaneously within the unified memory budget.
