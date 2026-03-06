// ============================================================
// BookBrief — Audio Narration API Route (Placeholder)
// GET /api/audio/[bookId]
// Feature: DISABLED — Coming Soon
// ============================================================

import { NextRequest, NextResponse } from "next/server";
import { audioNarrationService } from "@/backend/services/audioNarrationService";

export async function GET(
    _request: NextRequest,
    { params }: { params: Promise<{ bookId: string }> }
) {
    const { bookId } = await params;

    const result = await audioNarrationService.getNarration({ bookId });

    return NextResponse.json(result, {
        status: result.status === "coming_soon" ? 503 : 200,
        headers: {
            "X-Feature-Status": "coming-soon",
            "X-Audio-Provider": audioNarrationService.getConfig().provider,
        },
    });
}
