/**
 * app/api/chat/message/route.ts
 * ─────────────────────────────────────────────────────────────────
 * POST /api/chat/message
 *
 * Flow:
 *   1. Clerk auth()  → verify userId
 *   2. prisma.user.upsert  → guarantee DB row exists (atomic, no race)
 *   3. notifyNewMessage → write RollingMemory + distill
 *   4. getUserContext → build AI prompt context
 *   5. generateChatResponse → Mac Model Backend (isolated try/catch)
 *   6. Return reply + memorySnapshot
 */

import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { notifyNewMessage } from "@/services/memory_system/memoryService";
import { getUserContext } from "@/services/memory_system/memoryReader";
import { generateChatResponse } from "@/services/model_backend/client";
import prisma from "@/app/lib/prisma";

export async function POST(req: Request) {
  try {
    // ── 1. Auth ──────────────────────────────────────────────────
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // ── 2. Parse body ────────────────────────────────────────────
    const body = await req.json();
    const content: string = body?.content?.trim();
    const sessionId: string = body?.sessionId;
    
    if (!content || !sessionId) {
      return NextResponse.json(
        { error: "Message content and sessionId are required" },
        { status: 400 }
      );
    }

    // ── 3. Guarantee User Row Exists (atomic upsert) ─────────────
    // Uses Clerk's `userId` as the stable unique key.
    // On first message: creates the row. On every subsequent message: no-op update.
    // This is a single SQL UPSERT — there is no gap between check and write,
    // so RollingMemory's FK constraint can NEVER be violated.
    await prisma.user.upsert({
      where: { id: userId },
      create: {
        id: userId,
        name: "User",
        email: `${userId}@clerk.local`,
      },
      update: {}, // row already exists — do nothing
    });

    // ── 3.5 Guarantee ChatSession Exists ─────────────────────────
    await prisma.chatSession.upsert({
      where: { id: sessionId },
      create: {
        id: sessionId,
        userId: userId,
        title: "New Chat",
      },
      update: {},
    });

    // ── 4. Notify memory system (writes RollingMemory, returns rollingMemId) ──
    const { emotion, intensity, rollingMemId } = await notifyNewMessage(userId, sessionId, content);

    // ── 5. Read back full context for AI prompt ─────────────────────
    const context = await getUserContext(userId, sessionId);

    // ── 6. Build response via Mac Model Backend ─────────────────────
    const history = context.recentMessages.map((m) => ({
      user: m.message,
      user_emotions: m.emotion,
      raw_assistant: "",
    }));

    let aiReply = "I am currently unable to process your request. Your message has been saved.";
    try {
      const aiResponseData = await generateChatResponse(
        content,
        `<${emotion}:${intensity}>`,
        history,
        context.promptSummary,
        0.4,
        200
      );
      aiReply = aiResponseData.clean_text || aiResponseData;
    } catch (modelError: any) {
      console.error("[chat/message] Model backend error (DB state preserved):", modelError.message);
    }

    // ── 7. Persist AI reply and trigger distillation ──
    await import("@/services/memory_system/memoryService").then(({ finalizeExchange }) =>
      finalizeExchange(userId, sessionId, rollingMemId, aiReply)
    );

    return NextResponse.json({
      reply: aiReply,
      memorySnapshot: {
        currentEmotion: emotion,
        currentIntensity: intensity,
        lookupBlocksStored: context.recentLookups.length,
        ledgerActive: context.ledger !== null,
        promptSummary: context.promptSummary,
      },
    });

  } catch (error: any) {
    console.error("[/api/chat/message] Unhandled error:", error);
    return NextResponse.json(
      { error: `Internal server error: ${error.message || String(error)}` },
      { status: 500 }
    );
  }
}
