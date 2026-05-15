/**
 * distillationService.ts
 * ─────────────────────────────────────────────────────────────────
 * Handles the two-phase distillation pipeline:
 *
 *   Phase 1 — Rolling → Lookup
 *     Every N rolling messages are collapsed into one LookupMemory
 *     summary block. The consumed rolling rows are deleted.
 *
 *   Phase 2 — Lookup → Ledger
 *     Every M lookup blocks are collapsed into the user's single
 *     LedgerMemory entry (updated in place). Consumed lookup rows
 *     are deleted.
 *
 * Thresholds (easily tweakable):
 *   ROLLING_THRESHOLD  = 10  messages  → 1 LookupMemory block
 *   LOOKUP_THRESHOLD   =  5  blocks    → LedgerMemory update
 */

import prisma from "@/app/lib/prisma";
import {
  getDominantEmotion,
  emotionToScore,
} from "./emotionTagger";
import { summarizeText } from "../model_backend/client";

// ── Configurable thresholds ────────────────────────────────────────
const ROLLING_THRESHOLD = 10; // rolling rows per lookup block
const LOOKUP_THRESHOLD = 5;   // lookup blocks per ledger update

// ── Phase 1: Rolling Memory → Lookup Memory ────────────────────────
/**
 * Checks if distillation from Rolling → Lookup should run for a user.
 * If yes, takes the oldest ROLLING_THRESHOLD rows, summarises them,
 * writes a LookupMemory block, and deletes the consumed rows.
 */
export async function distillRollingToLookup(userId: string, sessionId: string): Promise<void> {
  // Count unprocessed rolling messages
  const count = await prisma.rollingMemory.count({ where: { sessionId } });
  if (count < ROLLING_THRESHOLD) return;

  // Grab the oldest N rows
  const rows = await prisma.rollingMemory.findMany({
    where: { sessionId },
    orderBy: { timestamp: "asc" },
    take: ROLLING_THRESHOLD,
  });

  if (rows.length < ROLLING_THRESHOLD) return;

  // Compute dominant emotion and average intensity
  const emotions = rows.map((r) => r.emotion);
  const dominantEmotion = getDominantEmotion(emotions);
  const avgIntensity = Math.round(
    rows.reduce((sum, r) => sum + r.intensity, 0) / rows.length
  );

  // Build a narrative summary from the messages using BitNet (via Mac API)
  const summary = await summarizeText(rows.map((r) => r.message));

  const startTime = rows[0].timestamp;
  const endTime = rows[rows.length - 1].timestamp;
  const ids = rows.map((r) => r.id);

  // Write lookup block + delete consumed rolling rows in one transaction
  await prisma.$transaction([
    prisma.lookupMemory.create({
      data: {
        userId,
        sessionId,
        startTime,
        endTime,
        summary,
        emotion: dominantEmotion,
        intensity: avgIntensity,
      },
    }),
    prisma.rollingMemory.deleteMany({
      where: { id: { in: ids } },
    }),
  ]);

  console.log(
    `[Memory] Distilled ${rows.length} rolling rows → LookupMemory for user ${userId}`
  );
}

// ── Phase 2: Lookup Memory → Ledger Memory ─────────────────────────
/**
 * Checks if distillation from Lookup → Ledger should run for a user.
 * If yes, takes the oldest LOOKUP_THRESHOLD blocks, builds a trend
 * sequence, upserts the LedgerMemory entry, and deletes consumed rows.
 */
export async function distillLookupToLedger(userId: string): Promise<void> {
  const count = await prisma.lookupMemory.count({ where: { userId } });
  if (count < LOOKUP_THRESHOLD) return;

  const blocks = await prisma.lookupMemory.findMany({
    where: { userId },
    orderBy: { startTime: "asc" },
    take: LOOKUP_THRESHOLD,
  });

  if (blocks.length < LOOKUP_THRESHOLD) return;

  const emotions = blocks.map((b) => b.emotion);
  const trendSequence = emotions.map((e) => emotionToScore(e));
  const ids = blocks.map((b) => b.id);
  const lastLookupAt = blocks[blocks.length - 1].endTime;

  // Fetch existing ledger to append rather than overwrite trend history
  const existing = await prisma.ledgerMemory.findUnique({ where: { userId } });

  const updatedEmotions = [...(existing?.emotions ?? []), ...emotions];
  const updatedTrend = [...(existing?.trendSequence ?? []), ...trendSequence];

  await prisma.$transaction([
    prisma.ledgerMemory.upsert({
      where: { userId },
      create: {
        userId,
        emotions: updatedEmotions,
        trendSequence: updatedTrend,
        lastLookupAt,
      },
      update: {
        emotions: updatedEmotions,
        trendSequence: updatedTrend,
        lastLookupAt,
      },
    }),
    prisma.lookupMemory.deleteMany({
      where: { id: { in: ids } },
    }),
  ]);

  console.log(
    `[Memory] Distilled ${blocks.length} lookup blocks → LedgerMemory for user ${userId}`
  );
}

// ── Helper: Build a simple text summary (Deprecated: Replaced by BitNet summarizer) ────────────────────────────
// function buildSummary(messages: string[], dominantEmotion: string): string {
//   ...
// }
