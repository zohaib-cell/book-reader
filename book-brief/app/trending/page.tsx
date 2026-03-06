"use client";
import React, { useEffect, useState } from "react";
import { Book } from "@/shared/types";
import BookCard from "@/app/components/BookCard";

export default function TrendingPage() {
    const [books, setBooks] = useState<Book[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/api/books?trending=true")
            .then((r) => r.json())
            .then((d) => { setBooks(d.books); setLoading(false); })
            .catch(() => setLoading(false));
    }, []);

    return (
        <div className="animate-fade-in">
            <div style={{
                padding: "48px 40px 40px",
                background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(245,166,35,0.08), transparent)",
                borderBottom: "1px solid var(--border-subtle)",
            }}>
                <div className="badge badge-amber" style={{ marginBottom: 16 }}>🔥 Trending</div>
                <h1 style={{ fontSize: 36, fontWeight: 800, letterSpacing: "-0.02em", marginBottom: 8 }}>What Everyone Is Reading</h1>
                <p style={{ fontSize: 16, color: "var(--text-muted)" }}>The most popular summaries right now.</p>
            </div>

            <div className="section">
                {loading ? (
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 16 }}>
                        {[...Array(6)].map((_, i) => <div key={i} className="skeleton" style={{ height: 140, borderRadius: 12 }} />)}
                    </div>
                ) : (
                    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                        {books.map((book, i) => (
                            <div key={book.id} style={{ display: "flex", gap: 16, alignItems: "center" }}>
                                <span style={{
                                    width: 32, height: 32, borderRadius: "50%", flexShrink: 0,
                                    background: i < 3 ? "linear-gradient(135deg, var(--accent), var(--accent-light))" : "var(--bg-elevated)",
                                    display: "flex", alignItems: "center", justifyContent: "center",
                                    fontSize: 14, fontWeight: 800,
                                    color: i < 3 ? "white" : "var(--text-muted)",
                                    border: i >= 3 ? "1px solid var(--border)" : "none",
                                }}>
                                    {i + 1}
                                </span>
                                <div style={{ flex: 1 }}>
                                    <BookCard book={book} variant="wide" />
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
