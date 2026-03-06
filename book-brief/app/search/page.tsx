"use client";
import React, { useEffect, useState, useCallback, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Book } from "@/shared/types";
import BookCard from "@/app/components/BookCard";

function SearchContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const q = searchParams.get("q") || "";

    const [query, setQuery] = useState(q);
    const [books, setBooks] = useState<Book[]>([]);
    const [generatedSummary, setGeneratedSummary] = useState<{
        summary: string;
        keyTakeaways: string[];
        readingTime: number;
        source: string;
    } | null>(null);
    const [loading, setLoading] = useState(false);
    const [summaryLoading, setSummaryLoading] = useState(false);

    const search = useCallback(async (term: string) => {
        if (!term.trim()) { setBooks([]); return; }
        setLoading(true);
        setGeneratedSummary(null);
        try {
            const res = await fetch(`/api/books?q=${encodeURIComponent(term)}`);
            const data = await res.json();
            setBooks(data.books);

            // If no results, trigger AI summarization
            if (data.books.length === 0) {
                setSummaryLoading(true);
                const sumRes = await fetch("/api/summarize", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ bookTitle: term }),
                });
                const sumData = await sumRes.json();
                setGeneratedSummary(sumData);
                setSummaryLoading(false);
            }
        } catch {
            setBooks([]);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        if (q) { setQuery(q); search(q); }
    }, [q, search]);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (query.trim()) router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    };

    return (
        <div className="animate-fade-in" style={{ padding: "40px" }}>
            <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 8, letterSpacing: "-0.02em" }}>Search</h1>
            <p style={{ color: "var(--text-muted)", marginBottom: 32 }}>Find any book — if it's not in our library, we'll generate a summary for you.</p>

            {/* Search form */}
            <form onSubmit={handleSearch} style={{ display: "flex", gap: 12, marginBottom: 40, maxWidth: 600 }}>
                <div style={{ position: "relative", flex: 1 }}>
                    <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", fontSize: 16, color: "var(--text-muted)" }}>🔍</span>
                    <input
                        id="search-page-input"
                        className="input"
                        type="text"
                        placeholder="Enter book title or author..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        style={{ paddingLeft: 44 }}
                        autoFocus
                    />
                </div>
                <button id="search-submit-btn" type="submit" className="btn btn-primary" style={{ flexShrink: 0 }}>
                    Search
                </button>
            </form>

            {/* Loading */}
            {loading && (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 16 }}>
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="skeleton" style={{ height: 140, borderRadius: 12 }} />
                    ))}
                </div>
            )}

            {/* Results */}
            {!loading && books.length > 0 && (
                <>
                    <p style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 20 }}>
                        Found <strong style={{ color: "var(--text-primary)" }}>{books.length}</strong> results for &ldquo;{q}&rdquo;
                    </p>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 16 }}>
                        {books.map((book) => <BookCard key={book.id} book={book} variant="wide" />)}
                    </div>
                </>
            )}

            {/* AI Generated summary */}
            {!loading && books.length === 0 && q && (
                <div className="animate-fade-in">
                    <div style={{
                        padding: "16px 20px", borderRadius: 12,
                        background: "var(--accent-dim)", border: "1px solid rgba(124,106,247,0.3)",
                        marginBottom: 24, display: "flex", alignItems: "center", gap: 12,
                    }}>
                        <span style={{ fontSize: 20 }}>🤖</span>
                        <div>
                            <p style={{ fontSize: 13, fontWeight: 600, color: "var(--accent-light)" }}>
                                &ldquo;{q}&rdquo; isn't in our library yet
                            </p>
                            <p style={{ fontSize: 12, color: "var(--text-muted)" }}>
                                Our AI is generating a summary for you
                            </p>
                        </div>
                    </div>

                    {summaryLoading && (
                        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                            <div className="skeleton" style={{ height: 20, width: "40%" }} />
                            <div className="skeleton" style={{ height: 16 }} />
                            <div className="skeleton" style={{ height: 16 }} />
                            <div className="skeleton" style={{ height: 16, width: "70%" }} />
                        </div>
                    )}

                    {generatedSummary && !summaryLoading && (
                        <div className="card" style={{ padding: "32px" }}>
                            <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 20 }}>
                                <h2 style={{ fontSize: 22, fontWeight: 700 }}>{q}</h2>
                                <span className="badge" style={{ background: "rgba(52,211,153,0.15)", color: "var(--emerald)" }}>
                                    🤖 AI Generated
                                </span>
                            </div>

                            <div style={{ padding: "16px 20px", background: "var(--bg-elevated)", borderRadius: 12, marginBottom: 24, borderLeft: "3px solid var(--accent)" }}>
                                <p style={{ fontSize: 15, lineHeight: 1.9, color: "var(--text-secondary)" }}>{generatedSummary.summary}</p>
                            </div>

                            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>⚡ Key Takeaways</h3>
                            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 12, marginBottom: 24 }}>
                                {generatedSummary.keyTakeaways.map((point, i) => (
                                    <li key={i} style={{ display: "flex", gap: 10 }}>
                                        <span style={{
                                            width: 22, height: 22, borderRadius: "50%", flexShrink: 0,
                                            background: "var(--accent-dim)", color: "var(--accent-light)",
                                            display: "flex", alignItems: "center", justifyContent: "center",
                                            fontSize: 11, fontWeight: 700,
                                        }}>{i + 1}</span>
                                        <span style={{ fontSize: 14, lineHeight: 1.5, color: "var(--text-secondary)" }}>{point}</span>
                                    </li>
                                ))}
                            </ul>

                            <p style={{ fontSize: 12, color: "var(--text-muted)" }}>
                                ⏱ ~{generatedSummary.readingTime} min read · Source: {generatedSummary.source}
                            </p>
                        </div>
                    )}
                </div>
            )}

            {/* Empty state */}
            {!loading && !q && (
                <div style={{ textAlign: "center", padding: "60px 0" }}>
                    <div style={{ fontSize: 64, marginBottom: 16 }}>🔍</div>
                    <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8 }}>Search for any book</h2>
                    <p style={{ color: "var(--text-muted)", fontSize: 15 }}>Type a title or author name to get started</p>
                </div>
            )}
        </div>
    );
}

export default function SearchPage() {
    return (
        <Suspense fallback={<div style={{ padding: 40 }}>Loading…</div>}>
            <SearchContent />
        </Suspense>
    );
}
