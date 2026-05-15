/**
 * emotionTagger.ts
 * ─────────────────────────────────────────────────────────────────
 * Emotion tagger backed by SamLowe/roberta-base-go_emotions via the
 * Hugging Face Inference API.
 *
 * The model outputs 28 GoEmotions labels. We map these to 7 canonical
 * emotion buckets that match the rest of the memory system (joy, love,
 * surprise, neutral, fear, sadness, anger, disgust).
 *
 * Falls back to a keyword heuristic if:
 *   - HUGGINGFACE_TOKEN is not set
 *   - The HF API is loading the model (503 cold-start)
 *   - Any network / quota error
 *
 * Interface contract:
 *   tagEmotion(text) → Promise<EmotionTag>
 *   getDominantEmotion(emotions[]) → string
 *   emotionToScore(emotion) → number
 *
 * To swap in a different model: only change HF_MODEL and
 * GO_EMOTIONS_MAP below — nothing else in the memory system changes.
 */

// ── Model config ───────────────────────────────────────────────────
// We call your Mac's FastAPI instance instead of Hugging Face
const MAC_API_URL = process.env.LOCAL_MODEL_API_URL || "http://localhost:8000";
const INFERENCE_TIMEOUT_MS = 3_000; // Local model should be fast

// ── Types ──────────────────────────────────────────────────────────
export type EmotionTag = {
  emotion: string;
  intensity: number; // 1–10 scale
  source: "roberta" | "fallback"; // useful for debugging/logging
};

// ── Sentiment score map (shared with distillationService) ──────────
export const EMOTION_SENTIMENT: Record<string, number> = {
  joy: 1.0,
  love: 0.9,
  surprise: 0.3,
  neutral: 0.0,
  fear: -0.6,
  sadness: -0.7,
  anger: -0.9,
  disgust: -0.8,
};

// ── GoEmotions (28-label) → canonical bucket mapping ──────────────
// Based on the full label list for SamLowe/roberta-base-go_emotions.
// Reference: https://huggingface.co/SamLowe/roberta-base-go_emotions
const GO_EMOTIONS_MAP: Record<string, string> = {
  // joy bucket
  joy: "joy",
  amusement: "joy",
  excitement: "joy",
  gratitude: "joy",
  optimism: "joy",
  pride: "joy",
  relief: "joy",
  admiration: "joy",
  approval: "joy",

  // love bucket
  love: "love",
  caring: "love",
  desire: "love",

  // surprise bucket
  surprise: "surprise",
  realization: "surprise",
  confusion: "surprise",

  // neutral bucket
  neutral: "neutral",
  curiosity: "neutral",

  // fear bucket
  fear: "fear",
  nervousness: "fear",

  // sadness bucket
  sadness: "sadness",
  grief: "sadness",
  disappointment: "sadness",
  remorse: "sadness",
  embarrassment: "sadness",

  // anger bucket
  anger: "anger",
  annoyance: "anger",
  disapproval: "anger",

  // disgust bucket
  disgust: "disgust",
};

// HF API returns: Array<Array<{ label: string; score: number }>>
type HFPrediction = { label: string; score: number };

// ── Primary tagger — Local SamLowe via Mac API ─────────────────
async function tagWithRoberta(message: string): Promise<EmotionTag | null> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), INFERENCE_TIMEOUT_MS);

    const response = await fetch(`${MAC_API_URL}/emotion`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text: message }),
      signal: controller.signal,
    });

    clearTimeout(timeout);

    if (!response.ok) {
      console.warn(`[EmotionTagger] Mac API ${response.status} — using fallback`);
      return null;
    }

    const data = await response.json();
    return { emotion: data.emotion, intensity: data.intensity, source: "roberta" };
  } catch (err: unknown) {
    if ((err as Error)?.name === "AbortError") {
      console.warn("[EmotionTagger] Mac API timed out — using fallback");
    } else {
      console.error("[EmotionTagger] Mac API error:", err);
    }
    return null;
  }
}

// ── Fallback tagger — keyword heuristic ───────────────────────────
const EMOTION_RULES: Array<{
  emotion: string;
  intensity: number;
  keywords: string[];
}> = [
  {
    emotion: "anger",
    intensity: 9,
    keywords: ["angry", "hate", "furious", "frustrated", "mad", "rage",
      "infuriated", "irritated", "outraged", "livid"],
  },
  {
    emotion: "sadness",
    intensity: 7,
    keywords: ["sad", "miss", "lonely", "hurt", "cry", "crying", "depressed",
      "unhappy", "miserable", "grief", "sorrow", "heartbroken"],
  },
  {
    emotion: "fear",
    intensity: 7,
    keywords: ["scared", "afraid", "anxious", "worried", "nervous", "terrified",
      "panic", "dread", "frightened", "uneasy"],
  },
  {
    emotion: "disgust",
    intensity: 7,
    keywords: ["disgusting", "gross", "nasty", "revolting", "awful",
      "horrible", "repulsive", "yuck"],
  },
  {
    emotion: "surprise",
    intensity: 6,
    keywords: ["wow", "surprised", "shocking", "unexpected", "whoa",
      "amazing", "unbelievable", "stunned"],
  },
  {
    emotion: "love",
    intensity: 9,
    keywords: ["love", "adore", "cherish", "affection", "devoted",
      "romantic", "caring", "darling"],
  },
  {
    emotion: "joy",
    intensity: 8,
    keywords: ["happy", "great", "excited", "wonderful", "fantastic",
      "awesome", "excellent", "delighted", "thrilled", "glad",
      "cheerful", "ecstatic", "overjoyed"],
  },
];

const DEFAULT_TAG: EmotionTag = { emotion: "neutral", intensity: 5, source: "fallback" };

function tagWithKeywords(message: string): EmotionTag {
  const lower = message.toLowerCase();
  for (const rule of EMOTION_RULES) {
    for (const keyword of rule.keywords) {
      if (new RegExp(`\\b${keyword}\\b`).test(lower)) {
        return { emotion: rule.emotion, intensity: rule.intensity, source: "fallback" };
      }
    }
  }
  return DEFAULT_TAG;
}

// ── Public API ─────────────────────────────────────────────────────

/**
 * Tags a message with an emotion and intensity score.
 * Tries the RoBERTa model first; falls back to keyword heuristic.
 */
export async function tagEmotion(message: string): Promise<EmotionTag> {
  const roberta = await tagWithRoberta(message);
  if (roberta) return roberta;
  return tagWithKeywords(message);
}

/**
 * Given an array of emotion strings, returns the dominant one
 * (most frequent), with ties broken toward higher absolute sentiment.
 */
export function getDominantEmotion(emotions: string[]): string {
  if (emotions.length === 0) return "neutral";
  const counts: Record<string, number> = {};
  for (const e of emotions) counts[e] = (counts[e] ?? 0) + 1;

  return Object.entries(counts).sort((a, b) => {
    if (b[1] !== a[1]) return b[1] - a[1];
    return (
      Math.abs(EMOTION_SENTIMENT[b[0]] ?? 0) -
      Math.abs(EMOTION_SENTIMENT[a[0]] ?? 0)
    );
  })[0][0];
}

/** Converts an emotion label to its numeric sentiment score. */
export function emotionToScore(emotion: string): number {
  return EMOTION_SENTIMENT[emotion] ?? 0;
}
