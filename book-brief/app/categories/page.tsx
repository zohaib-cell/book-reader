"use client";
import React, { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Book, BookCategory } from "@/shared/types";
import BookCard from "@/app/components/BookCard";
import { CATEGORIES } from "@/app/components/CategoryGrid";

function CategoriesContent() {
    const searchParams = useSearchParams();
    const activeCat = (searchParams.get("cat") || "") as BookCategory | "";
    const [books, setBooks] = useState<Book[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!activeCat) { setBooks([]); return; }
        setLoading(true);
        fetch(`/api/books?category=${encodeURIComponent(activeCat)}`)
            .then((r) => r.json())
            .then((d) => { setBooks(d.books); setLoading(false); })
            .catch(() => setLoading(false));
    }, [activeCat]);

    return (
        <div className="animate-fade-in">
            {/* Header */}
            <div style={{
                padding: "48px 40px 40px",
                background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(124,106,247,0.08), transparent)",
                borderBottom: "1px solid var(--border-subtle)",
            }}>
                <div className="badge badge-accent" style={{ marginBottom: 16 }}>🗂️ Categories</div>
                <h1 style={{ fontSize: 36, fontWeight: 800, letterSpacing: "-0.02em", marginBottom: 8 }}>Browse by Genre</h1>
                <p style={{ fontSize: 16, color: "var(--text-muted)" }}>Pick a category and dive into curated summaries.</p>
            </div>

            {/* Category pills */}
            <div style={{ padding: "24px 40px", borderBottom: "1px solid var(--border-subtle)" }}>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                    <a
                        href="/categories"
                        style={{
                            padding: "8px 16px", borderRadius: 100, fontSize: 13, fontWeight: 500,
                            background: !activeCat ? "var(--accent)" : "var(--bg-elevated)",
                            color: !activeCat ? "white" : "var(--text-secondary)",
                            border: !activeCat ? "none" : "1px solid var(--border)",
                            textDecoration: "none", transition: "all 0.2s",
                        }}
                    >
                        All
                    </a>
                    {CATEGORIES.map((cat) => (
                        <a
                            key={cat.name}
                            href={`/categories?cat=${encodeURIComponent(cat.name)}`}
                            style={{
                                padding: "8px 16px", borderRadius: 100, fontSize: 13, fontWeight: 500,
                                background: activeCat === cat.name ? "var(--accent)" : "var(--bg-elevated)",
                                color: activeCat === cat.name ? "white" : "var(--text-secondary)",
                                border: activeCat === cat.name ? "none" : "1px solid var(--border)",
                                textDecoration: "none", transition: "all 0.2s",
                                display: "inline-flex", alignItems: "center", gap: 6,
                            }}
                        >
                            {cat.icon} {cat.name}
                        </a>
                    ))}
                </div>
            </div>

            {/* Books */}
            <div className="section">
                {!activeCat && (
                    <div style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
                        gap: 16,
                    }}>
                        {CATEGORIES.map((cat) => (
                            <a
                                key={cat.name}
                                href={`/categories?cat=${encodeURIComponent(cat.name)}`}
                                style={{ textDecoration: "none" }}
                            >
                                <div
                                    className="card"
                                    style={{
                                        padding: "24px 16px", textAlign: "center", cursor: "pointer",
                                        position: "relative", overflow: "hidden",
                                        transition: "all 0.25s",
                                    }}
                                >
                                    <div style={{
                                        position: "absolute", top: -16, right: -16,
                                        width: 64, height: 64, borderRadius: "50%",
                                        background: cat.color, opacity: 0.1, filter: "blur(16px)",
                                    }} />
                                    <div style={{ fontSize: 32, marginBottom: 10 }}>{cat.icon}</div>
                                    <p style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)", marginBottom: 4 }}>{cat.name}</p>
                                    <p style={{ fontSize: 11, color: "var(--text-muted)" }}>{cat.count} books</p>
                                </div>
                            </a>
                        ))}
                    </div>
                )}

                {activeCat && loading && (
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 16 }}>
                        {[...Array(4)].map((_, i) => <div key={i} className="skeleton" style={{ height: 140, borderRadius: 12 }} />)}
                    </div>
                )}

                {activeCat && !loading && (
                    <>
                        <div className="section-title" style={{ marginBottom: 20 }}>
                            {CATEGORIES.find((c) => c.name === activeCat)?.icon} {activeCat}
                            <span style={{ marginLeft: 8, fontSize: 13, color: "var(--text-muted)", fontWeight: 400 }}>
                                {books.length} summaries
                            </span>
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 16 }}>
                            {books.map((book) => <BookCard key={book.id} book={book} variant="wide" />)}
                        </div>
                        {books.length === 0 && (
                            <div style={{ textAlign: "center", padding: "60px 0" }}>
                                <div style={{ fontSize: 48, marginBottom: 16 }}>📭</div>
                                <p style={{ color: "var(--text-muted)" }}>No books in this category yet.</p>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}

export default function CategoriesPage() {
    return (
        <Suspense fallback={<div style={{ padding: 40 }}>Loading…</div>}>
            <CategoriesContent />
        </Suspense>
    );
}
