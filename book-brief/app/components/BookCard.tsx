"use client";
import React from "react";
import { Book } from "@/shared/types";
import { useRouter } from "next/navigation";
import { useAuth } from "@/app/context/AuthContext";

interface BookCardProps {
    book: Book;
    variant?: "default" | "wide" | "compact";
}

export default function BookCard({ book, variant = "default" }: BookCardProps) {
    const router = useRouter();
    const { isAuthenticated, isBookSaved, saveBook, unsaveBook } = useAuth();
    const saved = isBookSaved(book.id);

    const handleClick = () => router.push(`/book/${book.id}`);
    const handleSave = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (saved) unsaveBook(book.id);
        else saveBook(book.id);
    };

    if (variant === "wide") {
        return (
            <div
                className="card"
                onClick={handleClick}
                style={{ display: "flex", gap: 20, padding: 20, cursor: "pointer", minWidth: 340, maxWidth: 420 }}
            >
                <img
                    src={book.coverImage}
                    alt={book.title}
                    className="book-cover"
                    style={{ width: 72, height: 108, flexShrink: 0, objectFit: "cover" }}
                    onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://via.placeholder.com/72x108/16161f/7c6af7?text=${encodeURIComponent(book.title.slice(0, 2))}`;
                    }}
                />
                <div style={{ flex: 1, overflow: "hidden" }}>
                    {book.trending && (
                        <span className="badge badge-amber" style={{ marginBottom: 6, display: "inline-flex" }}>
                            🔥 Trending
                        </span>
                    )}
                    <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 4, lineHeight: 1.3, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>
                        {book.title}
                    </h3>
                    <p style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 8 }}>{book.author}</p>
                    <p style={{ fontSize: 12, color: "var(--text-secondary)", lineHeight: 1.5, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>
                        {book.shortSummary}
                    </p>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 10 }}>
                        <span style={{ fontSize: 11, color: "var(--text-muted)" }}>⏱ {book.readingTime} min read</span>
                        <span className="badge badge-accent" style={{ fontSize: 10 }}>{book.category}</span>
                    </div>
                </div>
            </div>
        );
    }

    if (variant === "compact") {
        return (
            <div
                className="card"
                onClick={handleClick}
                style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", cursor: "pointer" }}
            >
                <img
                    src={book.coverImage}
                    alt={book.title}
                    className="book-cover"
                    style={{ width: 40, height: 56, flexShrink: 0 }}
                    onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://via.placeholder.com/40x56/16161f/7c6af7?text=${encodeURIComponent(book.title.slice(0, 2))}`;
                    }}
                />
                <div style={{ flex: 1, overflow: "hidden" }}>
                    <p style={{ fontSize: 13, fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{book.title}</p>
                    <p style={{ fontSize: 12, color: "var(--text-muted)" }}>{book.author}</p>
                </div>
                <span style={{ fontSize: 11, color: "var(--text-muted)", flexShrink: 0 }}>{book.readingTime}m</span>
            </div>
        );
    }

    // Default card
    return (
        <div
            className="card"
            onClick={handleClick}
            style={{ width: 180, flexShrink: 0, cursor: "pointer", overflow: "hidden", position: "relative" }}
        >
            {/* Save button */}
            {isAuthenticated && (
                <button
                    onClick={handleSave}
                    title={saved ? "Remove from library" : "Save to library"}
                    style={{
                        position: "absolute", top: 8, right: 8, zIndex: 2,
                        width: 30, height: 30, borderRadius: "50%",
                        background: saved ? "var(--accent)" : "rgba(10,10,15,0.7)",
                        border: saved ? "none" : "1px solid var(--border)",
                        color: saved ? "white" : "var(--text-muted)",
                        cursor: "pointer", fontSize: 13,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        transition: "all 0.2s",
                    }}
                    className="save-btn"
                >
                    {saved ? "♥" : "♡"}
                </button>
            )}

            {/* Cover */}
            <div style={{ position: "relative", paddingBottom: "140%", overflow: "hidden" }}>
                <img
                    src={book.coverImage}
                    alt={book.title}
                    style={{
                        position: "absolute", inset: 0, width: "100%", height: "100%",
                        objectFit: "cover",
                    }}
                    onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://via.placeholder.com/180x252/16161f/7c6af7?text=${encodeURIComponent(book.title.slice(0, 4))}`;
                    }}
                />
                {book.trending && (
                    <div style={{
                        position: "absolute", bottom: 8, left: 8,
                        background: "rgba(245, 166, 35, 0.9)", color: "#0a0a0f",
                        fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 100,
                    }}>🔥 HOT</div>
                )}
            </div>

            {/* Info */}
            <div style={{ padding: "14px 14px 16px" }}>
                <h3 style={{
                    fontSize: 13, fontWeight: 600, lineHeight: 1.3, marginBottom: 4,
                    overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical",
                }}>{book.title}</h3>
                <p style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 8, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{book.author}</p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 11, color: "var(--text-muted)" }}>⏱ {book.readingTime}m</span>
                    <div style={{ display: "flex", gap: 1 }}>
                        {[1, 2, 3, 4, 5].map((s) => (
                            <span key={s} style={{ fontSize: 9, color: s <= Math.round(book.rating) ? "var(--amber)" : "var(--text-muted)" }}>★</span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
