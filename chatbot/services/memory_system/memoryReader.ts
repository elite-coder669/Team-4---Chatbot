/**
 * memoryReader.ts
 * ─────────────────────────────────────────────────────────────────
 * Read-side utilities for the memory system.
 *
 * getUserContext() builds a structured snapshot of everything known
 * about a user's emotional state & conversation history. This object
 * is ready to be injected into an AI system prompt.
 */

import prisma from "@/app/lib/prisma";

// ── Types ──────────────────────────────────────────────────────────

export type RecentMessage = {
  message: string;
  emotion: string;
  intensity: number;
  timestamp: Date;
};

export type LookupBlock = {
  summary: string;
  emotion: string;
  intensity: number;
  startTime: Date;
  endTime: Date;
};

export type LedgerState = {
  emotions: string[];
  trendSequence: number[];
  lastLookupAt: Date;
} | null;

export type UserMemoryContext = {
  userId: string;
  recentMessages: RecentMessage[];
  recentLookups: LookupBlock[];
  ledger: LedgerState;
  /** A ready-made summary string for pasting into an AI prompt. */
  promptSummary: string;
};

// ── Main reader ────────────────────────────────────────────────────

const RECENT_ROLLING = 5;  // last N rolling messages to include
const RECENT_LOOKUPS = 3;  // last M lookup blocks to include

/**
 * Returns a structured context object for the given user.
 * Safe to call even if the user has no memory yet (returns empty context).
 */
export async function getUserContext(
  userId: string,
  sessionId: string
): Promise<UserMemoryContext> {
  const [rolling, lookups, ledger] = await Promise.all([
    prisma.rollingMemory.findMany({
      where: { sessionId },
      orderBy: { timestamp: "desc" },
      take: RECENT_ROLLING,
      select: { message: true, emotion: true, intensity: true, timestamp: true },
    }),
    prisma.lookupMemory.findMany({
      where: { sessionId },
      orderBy: { endTime: "desc" },
      take: RECENT_LOOKUPS,
      select: {
        summary: true,
        emotion: true,
        intensity: true,
        startTime: true,
        endTime: true,
      },
    }),
    prisma.ledgerMemory.findUnique({
      where: { userId },
      select: { emotions: true, trendSequence: true, lastLookupAt: true },
    }),
  ]);

  // Reverse rolling so it's chronological (oldest → newest)
  const recentMessages = [...rolling].reverse();

  const promptSummary = buildPromptSummary(recentMessages, lookups, ledger);

  return {
    userId,
    recentMessages,
    recentLookups: lookups,
    ledger,
    promptSummary,
  };
}

// ── Prompt builder ─────────────────────────────────────────────────

function buildPromptSummary(
  recentMessages: RecentMessage[],
  lookups: LookupBlock[],
  ledger: LedgerState
): string {
  const parts: string[] = [];

  // Long-term trend (Ledger)
  if (ledger && ledger.trendSequence.length > 0) {
    const trend = ledger.trendSequence.slice(-10); // last 10 data points
    const avgTrend = trend.reduce((a, b) => a + b, 0) / trend.length;
    const trendDesc =
      avgTrend > 0.3
        ? "generally positive"
        : avgTrend < -0.3
        ? "generally negative"
        : "mixed/neutral";

    const recentEmotions = ledger.emotions.slice(-5).join(", ");
    parts.push(
      `[Long-term mood] The user's emotional trend has been ${trendDesc}. ` +
        `Recent emotion sequence: ${recentEmotions}.`
    );
  }

  // Medium-term context (Lookup blocks)
  if (lookups.length > 0) {
    const summaries = lookups
      .map(
        (l) =>
          `• ${l.emotion} (intensity ${l.intensity}/10): ${l.summary}`
      )
      .join("\n");
    parts.push(`[Recent conversation periods]\n${summaries}`);
  }

  // Short-term context (Rolling messages)
  if (recentMessages.length > 0) {
    const msgs = recentMessages
      .map(
        (m) =>
          `• [${m.emotion}] "${m.message.substring(0, 100)}${
            m.message.length > 100 ? "…" : ""
          }"`
      )
      .join("\n");
    parts.push(`[Last few messages]\n${msgs}`);
  }

  if (parts.length === 0) {
    return "This is the beginning of the conversation. No memory context available yet.";
  }

  return (
    "=== User Memory Context ===\n" +
    parts.join("\n\n") +
    "\n==========================="
  );
}
