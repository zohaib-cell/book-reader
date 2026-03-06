// ============================================================
// BookBrief — Single Book API Route
// GET /api/books/[id]
// ============================================================

import { NextRequest, NextResponse } from "next/server";
import { bookService } from "@/backend/services/bookService";
import { authService } from "@/backend/services/authService";

export async function GET(
    _request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    const book = await bookService.getById(id);

    if (!book) {
        return NextResponse.json({ error: "Book not found" }, { status: 404 });
    }

    return NextResponse.json(book);
}

export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;

    // Basic admin check
    const token = request.headers.get("Authorization")?.replace("Bearer ", "");
    if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const user = authService.validateToken(token);
    if (!user || user.role !== "admin") {
        return NextResponse.json({ error: "Admin access required" }, { status: 403 });
    }

    try {
        const body = await request.json();
        const updatedBook = await bookService.updateBook(id, body);
        if (!updatedBook) {
            return NextResponse.json({ error: "Book not found" }, { status: 404 });
        }
        return NextResponse.json(updatedBook);
    } catch (error) {
        return NextResponse.json({ error: "Failed to update book" }, { status: 500 });
    }
}
