"use client";
import React, { useEffect, useState } from "react";
import { Book } from "@/shared/types";
import BookCard from "@/app/components/BookCard";
import CategoryGrid from "@/app/components/CategoryGrid";

export default function ExplorePage() {
    const [books, setBooks] = useState<Book[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/api/books?limit=20")
            .then((r) => r.json())
            .then((d) => { setBooks(d.books); setLoading(false); })
            .catch(() => setLoading(false));
    }, []);

    return (
        <div className="animate-fade-in">
            {/* Header */}
            <div style={{
                padding: "48px 40px 40px",
                background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(124,106,247,0.1), transparent)",
                borderBottom: "1px solid var(--border-subtle)",
            }}>
                <div className="badge badge-accent" style={{ marginBottom: 16 }}>🔭 Explore</div>
                <h1 style={{ fontSize: 36, fontWeight: 800, letterSpacing: "-0.02em", marginBottom: 8 }}>Discover Your Next Read</h1>
                <p style={{ fontSize: 16, color: "var(--text-muted)", maxWidth: 480 }}>
                    Browse our curated library of book summaries. Every idea, every insight — ready in minutes.
                </p>
            </div>

            {/* All books */}
            <div className="section">
                <div className="section-title">
                    📚 All Summaries
                    <span style={{ marginLeft: "auto", fontSize: 12, color: "var(--text-muted)", fontWeight: 400 }}>
                        {books.length} books
                    </span>
                </div>

                {loading ? (
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 16 }}>
                        {[...Array(12)].map((_, i) => (
                            <div key={i} className="skeleton" style={{ height: 280, borderRadius: 12 }} />
                        ))}
                    </div>
                ) : (
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 16 }}>
                        {books.map((book) => <BookCard key={book.id} book={book} />)}
                    </div>
                )}
            </div>

            {/* Categories */}
            <div className="section" style={{ paddingTop: 0 }}>
                <div className="divider" />
                <div className="section-title">🗂️ Browse by Category</div>
                <CategoryGrid />
            </div>
        </div>
    );
}
