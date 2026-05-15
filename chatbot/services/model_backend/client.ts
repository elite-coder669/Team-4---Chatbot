/**
 * services/model_backend/client.ts
 * ─────────────────────────────────────────────────────────────────
 * Dedicated isolated client for the Mac-hosted Machine Learning backend.
 * Provides direct communication for generative AI (Mistral/Gemma) and 
 * auxiliary lightweight ML models (Emotion/SamLowe).
 * 
 * Features:
 * - Robust error handling isolating ML API timeouts from Postgres.
 * - Centralized env configuration for cloudflare-tunnel access.
 */

const API_BASE_URL = process.env.LOCAL_MODEL_API_URL || "http://localhost:8000";

// Standard polling generic method. Kept internal.
async function pollTask(taskId: string, intervalMs = 2000, maxRetries = 150): Promise<any> {
    for (let i = 0; i < maxRetries; i++) {
        try {
            const res = await fetch(`${API_BASE_URL}/task/${taskId}`, {
                cache: 'no-store'
            });
            
            if (!res.ok) {
                console.warn(`[Model API] Polling HTTP error ${res.status}`);
                throw new Error("Task polling HTTP failed.");
            }
            
            const data = await res.json();
            
            if (data.status === "completed") {
                return data.result;
            } else if (data.status === "failed") {
                console.error(`[Model API] Task failed remotely: ${data.error}`);
                throw new Error(`Generation blocked: ${data.error}`);
            }
            
            // Wait before next check
            await new Promise(r => setTimeout(r, intervalMs));
        } catch (error: any) {
            console.error(`[Model API] Network/Parse Error Polling Task:`, error.message);
            // Optionally we can fail fast here, but let's retry basic network errors in case tunnel blips.
            await new Promise(r => setTimeout(r, intervalMs));
        }
    }
    throw new Error("Task polling timed out waiting for ML inference.");
}

/**
 * Triggers a Background Generation Task and Polls for Completion.
 */
export async function generateChatResponse(
    userMsg: string,
    userEms: string,
    history: any[] = [],
    situation: string = "General conversation",
    temperature: number = 0.4,
    maxTokens: number = 200
) {
    try {
        const startRes = await fetch(`${API_BASE_URL}/chat`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                user_msg: userMsg,
                user_ems: userEms,
                history,
                situation,
                temperature,
                max_tokens: maxTokens
            }),
            cache: 'no-store'
        });

        if (!startRes.ok) {
            throw new Error(`Failed to enqueue chat task. Status: ${startRes.status}`);
        }

        const { task_id } = await startRes.json();
        
        // Wait and Return the asynchronous model processing result
        const result = await pollTask(task_id);
        return result; 

    } catch (error: any) {
        console.error("[Model Client] Error in generation pipeline:", error.message);
        throw error;
    }
}

/**
 * Summarization specific backend call.
 */
export async function summarizeText(messages: string[]) {
    try {
        const startRes = await fetch(`${API_BASE_URL}/summarize`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ messages }),
            cache: 'no-store'
        });

        if (!startRes.ok) {
            throw new Error("Failed to enqueue summarization task.");
        }

        const { task_id } = await startRes.json();
        const result = await pollTask(task_id);
        return result.summary;
    } catch (error) {
        console.error("[Model Client] Error in summarization:", error);
        throw error;
    }
}
