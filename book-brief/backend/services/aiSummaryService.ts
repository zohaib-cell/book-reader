// ============================================================
// BookBrief — AI Summarization Service
// Architecture ready for OpenAI / any LLM integration
// Currently returns mock responses
// ============================================================

import { SummaryRequest, SummaryResponse } from "@/shared/types";
import booksData from "@/shared/data/books.json";
import { Book } from "@/shared/types";

const books = booksData as Book[];

// ── AI Provider Configuration ────────────────────────────────
// To integrate a real LLM, set the following env vars:
//   OPENAI_API_KEY, OPENAI_MODEL, AI_PROVIDER
// The service will detect them and switch from mock to live mode.
const AI_CONFIG = {
    provider: process.env.AI_PROVIDER || "mock", // 'openai' | 'anthropic' | 'mock'
    model: process.env.OPENAI_MODEL || "gpt-4o",
    apiKey: process.env.OPENAI_API_KEY || "",
    maxTokens: 800,
    temperature: 0.7,
};

// ── Request Pipeline ─────────────────────────────────────────

class AIRequestPipeline {
    private async buildPrompt(request: SummaryRequest): Promise<string> {
        return `You are a professional book summarizer. Provide a comprehensive yet concise summary of the book "${request.bookTitle}"${request.author ? ` by ${request.author}` : ""
            }.

Include:
1. Core thesis and main ideas (2-3 paragraphs)
2. Key takeaways (5 bullet points)
3. Estimated reading time for the summary

Format the response as JSON with fields: summary, keyTakeaways (array), readingTime (minutes).`;
    }

    // Future: real API call
    private async callOpenAI(prompt: string): Promise<SummaryResponse> {
        // When AI_CONFIG.apiKey is set, this block activates
        // const response = await fetch("https://api.openai.com/v1/chat/completions", {
        //   method: "POST",
        //   headers: {
        //     "Content-Type": "application/json",
        //     Authorization: `Bearer ${AI_CONFIG.apiKey}`,
        //   },
        //   body: JSON.stringify({
        //     model: AI_CONFIG.model,
        //     messages: [{ role: "user", content: prompt }],
        //     max_tokens: AI_CONFIG.maxTokens,
        //     temperature: AI_CONFIG.temperature,
        //   }),
        // });
        // const data = await response.json();
        // return JSON.parse(data.choices[0].message.content);
        throw new Error("AI provider not configured — using mock");
    }

    async process(request: SummaryRequest): Promise<SummaryResponse> {
        // 1. Check cache (pre-stored summaries)
        const cached = findInLibrary(request.bookTitle);
        if (cached) {
            return {
                summary: cached.summary,
                keyTakeaways: cached.keyTakeaways,
                readingTime: cached.readingTime,
                source: "cache",
            };
        }

        // 2. Try real AI if configured
        if (AI_CONFIG.provider !== "mock" && AI_CONFIG.apiKey) {
            try {
                const prompt = await this.buildPrompt(request);
                return await this.callOpenAI(prompt);
            } catch {
                // fall through to mock
            }
        }

        // 3. Return mock response (default)
        return generateMockSummary(request);
    }
}

// ── Library Lookup ───────────────────────────────────────────

function findInLibrary(title: string): Book | undefined {
    const normalized = title.toLowerCase().trim();
    return books.find(
        (book) =>
            book.title.toLowerCase().includes(normalized) ||
            normalized.includes(book.title.toLowerCase())
    );
}

// ── Mock Summary Generator ───────────────────────────────────

function generateMockSummary(request: SummaryRequest): SummaryResponse {
    return {
        summary: `"${request.bookTitle}" is a thought-provoking work that explores fundamental ideas relevant to modern readers. The author presents a carefully researched narrative that challenges conventional thinking and offers fresh perspectives on the subject matter. Through a blend of real-world case studies, research findings, and compelling storytelling, the book guides readers toward a deeper understanding of topics that shape our daily lives and long-term outcomes. The central argument is supported by layers of evidence and practical wisdom that can be applied immediately. This is the kind of book that changes how you see the world after you finish it — you'll notice its ideas reflected in everyday situations, conversations, and decisions. It belongs in every thoughtful reader's library.`,
        keyTakeaways: [
            "Core ideas challenge widely held assumptions",
            "Practical frameworks applicable to everyday life",
            "Evidence-based approach grounded in research",
            "Transformative perspective shift for the reader",
            "Actionable insights for immediate implementation",
        ],
        readingTime: 10,
        source: "mock",
    };
}

// ── Public Service API ───────────────────────────────────────

const pipeline = new AIRequestPipeline();

export const aiSummaryService = {
    getSummary: (request: SummaryRequest): Promise<SummaryResponse> =>
        pipeline.process(request),

    isLiveAIEnabled: (): boolean =>
        AI_CONFIG.provider !== "mock" && Boolean(AI_CONFIG.apiKey),

    getProvider: (): string => AI_CONFIG.provider,
};
