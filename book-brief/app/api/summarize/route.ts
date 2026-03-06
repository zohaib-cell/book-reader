// ============================================================
// BookBrief — AI Summarization API Route
// POST /api/summarize
// Body: { bookTitle: string, author?: string }
// ============================================================

import { NextRequest, NextResponse } from "next/server";
import { aiSummaryService } from "@/backend/services/aiSummaryService";
import { SummaryRequest } from "@/shared/types";

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { bookTitle, author } = body as SummaryRequest;

        if (!bookTitle || typeof bookTitle !== "string") {
            return NextResponse.json(
                { error: "bookTitle is required" },
                { status: 400 }
            );
        }

        const result = await aiSummaryService.getSummary({ bookTitle, author });

        return NextResponse.json({
            ...result,
            aiEnabled: aiSummaryService.isLiveAIEnabled(),
            provider: aiSummaryService.getProvider(),
        });
    } catch (error) {
        console.error("[/api/summarize]", error);
        return NextResponse.json(
            { error: "Failed to generate summary" },
            { status: 500 }
        );
    }
}
