// ============================================================
// BookBrief — Audio Narration Service
// Architecture ready — feature is DISABLED (coming soon)
// ============================================================

export interface AudioNarrationRequest {
    bookId: string;
    voiceModel?: string; // e.g. 'alloy', 'nova', 'shimmer' (OpenAI TTS)
    speed?: number; // 0.5 – 2.0
}

export interface AudioNarrationResponse {
    audioUrl: string | null;
    duration: number; // seconds
    voiceModel: string;
    status: "available" | "coming_soon" | "error";
    message: string;
}

// ── TTS Provider Configuration ───────────────────────────────
// To enable audio narration, set AI_AUDIO_ENABLED=true and
// OPENAI_API_KEY in environment variables.
// Voice models: alloy | echo | fable | onyx | nova | shimmer
const AUDIO_CONFIG = {
    enabled: process.env.AI_AUDIO_ENABLED === "true", // always false for now
    provider: process.env.AUDIO_PROVIDER || "openai-tts",
    defaultVoice: "nova",
    maxCharacters: 4096,
};

// ── Future TTS Integration (commented out, ready to activate) ──
// async function generateAudioOpenAI(text: string, voice: string): Promise<string> {
//   const response = await fetch("https://api.openai.com/v1/audio/speech", {
//     method: "POST",
//     headers: {
//       Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify({
//       model: "tts-1",
//       input: text.slice(0, AUDIO_CONFIG.maxCharacters),
//       voice,
//     }),
//   });
//   const audioBlob = await response.blob();
//   // Upload to cloud storage and return URL
//   return uploadToStorage(audioBlob);
// }

export const audioNarrationService = {
    /**
     * Returns narration for a book summary.
     * Currently always returns a "coming soon" response.
     * When AUDIO_CONFIG.enabled is true, activates the TTS pipeline.
     */
    getNarration: async (
        request: AudioNarrationRequest
    ): Promise<AudioNarrationResponse> => {
        if (!AUDIO_CONFIG.enabled) {
            return {
                audioUrl: null,
                duration: 0,
                voiceModel: AUDIO_CONFIG.defaultVoice,
                status: "coming_soon",
                message: "Audio narration is coming soon. Stay tuned!",
            };
        }

        // Future: real TTS implementation here
        return {
            audioUrl: null,
            duration: 0,
            voiceModel: request.voiceModel || AUDIO_CONFIG.defaultVoice,
            status: "error",
            message: "Audio service not yet configured",
        };
    },

    isEnabled: (): boolean => AUDIO_CONFIG.enabled,

    getConfig: () => ({
        provider: AUDIO_CONFIG.provider,
        defaultVoice: AUDIO_CONFIG.defaultVoice,
        enabled: AUDIO_CONFIG.enabled,
    }),
};
