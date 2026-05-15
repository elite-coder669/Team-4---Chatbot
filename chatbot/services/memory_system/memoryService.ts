/**
 * memoryService.ts
 * ─────────────────────────────────────────────────────────────────
 * The single Observer entry point for the memory system.
 *
 * The rest of the application only ever calls ONE function:
 *   notifyNewMessage(userId, content)
 *
 * Internally this:
 *   1. Tags the emotion of the message
 *   2. Persists it to RollingMemory
 *   3. Triggers Phase-1 distillation (Rolling → Lookup)
 *   4. Triggers Phase-2 distillation (Lookup → Ledger)
 *
 * Steps 3 & 4 are intentionally sequential so each phase can
 * feed into the next within the same request cycle.
 */

import prisma from "@/app/lib/prisma";
import { tagEmotion } from "./emotionTagger";
import {
  distillRollingToLookup,
  distillLookupToLedger,
} from "./distillationService";

export type NotifyResult = {
  emotion: string;
  intensity: number;
  rollingMemId: string;
};

/**
 * Primary Observer hook — called every time a user sends a message.
 *
 * @param userId  - Clerk user ID (string)
 * @param content - The raw message content
 * @returns       - The detected emotion + intensity for immediate UI use
 */
export async function notifyNewMessage(
  userId: string,
  sessionId: string,
  content: string
): Promise<NotifyResult> {
  // Step 1 — Emotion tagging (calls RoBERTa via HF API, or keyword fallback)
  const { emotion, intensity } = await tagEmotion(content);

  // Step 2 — Persist to RollingMemory
  const record = await prisma.rollingMemory.create({
    data: {
      userId,
      sessionId,
      message: content,
      emotion,
      intensity,
    },
  });

  return { emotion, intensity, rollingMemId: record.id };
}

export async function finalizeExchange(
  userId: string,
  sessionId: string,
  rollingMemId: string,
  assistantReply: string
) {
  // Save exact AI response to the user's prompt so history can be properly fetched later
  await prisma.rollingMemory.update({
    where: { id: rollingMemId },
    data: { assistantReply },
  });

  // Step 3 & 4 — Trigger distillation pipeline safely AFTER exchange completes
  try {
    await distillRollingToLookup(userId, sessionId);
    await distillLookupToLedger(userId);
  } catch (err) {
    console.error("[Memory] Distillation error:", err);
  }
}
