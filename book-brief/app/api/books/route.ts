// ============================================================
// BookBrief — Books API Route
// GET /api/books?q=query&category=X&trending=true
// ============================================================

import { NextRequest, NextResponse } from "next/server";
import { bookService } from "@/backend/services/bookService";
import { authService } from "@/backend/services/authService";
import { BookCategory } from "@/shared/types";

export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("q") || undefined;
    const category = (searchParams.get("category") as BookCategory) || undefined;
    const trending = searchParams.get("trending") === "true" ? true : searchParams.get("trending") === "false" ? false : undefined;
    const featured = searchParams.get("featured") === "true" ? true : searchParams.get("featured") === "false" ? false : undefined;
    const limit = parseInt(searchParams.get("limit") || "20");

    const results = await bookService.search({
        query,
        category,
        trending,
        featured,
        limit
    });

    return NextResponse.json({
        books: results,
        totalCount: results.length,
        query: query || null,
    });
}

export async function POST(request: NextRequest) {
    // Basic admin check
    const token = request.headers.get("Authorization")?.replace("Bearer ", "");
    if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const user = authService.validateToken(token);
    if (!user || user.role !== "admin") {
        return NextResponse.json({ error: "Admin access required" }, { status: 403 });
    }

    try {
        const body = await request.json();
        const newBook = await bookService.addBook(body);
        return NextResponse.json(newBook);
    } catch (error) {
        return NextResponse.json({ error: "Failed to add book" }, { status: 500 });
    }
}
