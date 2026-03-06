"use client";
import React, { useEffect, useState, use } from "react";
import { Book } from "@/shared/types";
import AudioPlayer from "@/app/components/AudioPlayer";
import BookCard from "@/app/components/BookCard";
import { useAuth } from "@/app/context/AuthContext";
import { useRecentlyViewed } from "@/app/context/RecentlyViewedContext";

export default function BookDetailPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = use(params);
    const [book, setBook] = useState<Book | null>(null);
    const [related, setRelated] = useState<Book[]>([]);
    const [loading, setLoading] = useState(true);
    const [notFound, setNotFound] = useState(false);
    const { isAuthenticated, user, isBookSaved, saveBook, unsaveBook } = useAuth();
    const { addToRecentlyViewed } = useRecentlyViewed();

    useEffect(() => {
        const fetchBook = async () => {
            try {
                const res = await fetch(`/api/books/${id}`);
                if (!res.ok) { setNotFound(true); setLoading(false); return; }
                const data: Book = await res.json();
                setBook(data);
                addToRecentlyViewed(id);

                // Fetch related books in same category
                const relRes = await fetch(`/api/books?category=${encodeURIComponent(data.category)}&limit=6`);
                const relData = await relRes.json();
                setRelated(relData.books.filter((b: Book) => b.id !== id).slice(0, 4));
            } catch {
                setNotFound(true);
            } finally {
                setLoading(false);
            }
        };
        fetchBook();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id]);

    if (loading) {
        return (
            <div style={{ padding: "40px 40px" }}>
                <div style={{ display: "flex", gap: 40 }}>
                    <div className="skeleton" style={{ width: 220, height: 330, borderRadius: 12, flexShrink: 0 }} />
                    <div style={{ flex: 1 }}>
                        <div className="skeleton" style={{ height: 36, width: "60%", marginBottom: 16 }} />
                        <div className="skeleton" style={{ height: 20, width: "30%", marginBottom: 24 }} />
                        <div className="skeleton" style={{ height: 16, marginBottom: 10 }} />
                        <div className="skeleton" style={{ height: 16, marginBottom: 10 }} />
                        <div className="skeleton" style={{ height: 16, width: "80%", marginBottom: 10 }} />
                    </div>
                </div>
            </div>
        );
    }

    if (notFound || !book) {
        return (
            <div style={{ padding: "80px", textAlign: "center" }}>
                <div style={{ fontSize: 64, marginBottom: 20 }}>📭</div>
                <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 12 }}>Book not found</h1>
                <p style={{ color: "var(--text-muted)", marginBottom: 24 }}>We couldn't find that book in our library.</p>
                <a href="/" className="btn btn-primary">Back to Library</a>
            </div>
        );
    }

    const saved = isBookSaved(book.id);

    return (
        <div className="animate-fade-in">
            {/* Book hero */}
            <div style={{
                padding: "40px",
                background: "radial-gradient(ellipse 100% 80% at 30% 0%, rgba(124,106,247,0.08), transparent)",
                borderBottom: "1px solid var(--border-subtle)",
            }}>
                <div style={{ display: "flex", gap: 40, flexWrap: "wrap" }}>
                    {/* Cover */}
                    <div style={{ flexShrink: 0 }}>
                        <img
                            src={book.coverImage}
                            alt={book.title}
                            style={{ width: 200, height: 300, objectFit: "cover", borderRadius: 12, boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}
                            onError={(e) => {
                                (e.target as HTMLImageElement).src = `https://via.placeholder.com/200x300/16161f/7c6af7?text=${encodeURIComponent(book.title.slice(0, 4))}`;
                            }}
                        />
                    </div>

                    {/* Meta */}
                    <div style={{ flex: 1, minWidth: 280 }}>
                        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 12 }}>
                            <span className="badge badge-accent">{book.category}</span>
                            {book.trending && <span className="badge badge-amber">🔥 Trending</span>}
                            {book.featured && <span className="badge badge-emerald">⭐ Featured</span>}
                        </div>

                        <h1 style={{ fontSize: "clamp(24px, 4vw, 36px)", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.2, marginBottom: 8 }}>
                            {book.title}
                        </h1>
                        <p style={{ fontSize: 18, color: "var(--text-secondary)", marginBottom: 20 }}>by {book.author}</p>

                        {/* Stats row */}
                        <div style={{ display: "flex", gap: 20, flexWrap: "wrap", marginBottom: 24 }}>
                            <div style={{ textAlign: "center" }}>
                                <div style={{ fontSize: 20, fontWeight: 700, color: "var(--accent-light)" }}>{book.readingTime}</div>
                                <div style={{ fontSize: 11, color: "var(--text-muted)" }}>min read</div>
                            </div>
                            <div style={{ textAlign: "center" }}>
                                <div style={{ fontSize: 20, fontWeight: 700, color: "var(--accent-light)" }}>{book.pages}</div>
                                <div style={{ fontSize: 11, color: "var(--text-muted)" }}>pages</div>
                            </div>
                            <div style={{ textAlign: "center" }}>
                                <div style={{ fontSize: 20, fontWeight: 700, color: "var(--amber)" }}>{book.rating}</div>
                                <div style={{ fontSize: 11, color: "var(--text-muted)" }}>rating</div>
                            </div>
                            <div style={{ textAlign: "center" }}>
                                <div style={{ fontSize: 20, fontWeight: 700, color: "var(--text-secondary)" }}>{book.publishedYear}</div>
                                <div style={{ fontSize: 11, color: "var(--text-muted)" }}>published</div>
                            </div>
                        </div>

                        {/* Star rating */}
                        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 24 }}>
                            <div style={{ display: "flex", gap: 2 }}>
                                {[1, 2, 3, 4, 5].map((s) => (
                                    <span key={s} style={{ fontSize: 16, color: s <= Math.round(book.rating) ? "var(--amber)" : "var(--text-muted)" }}>★</span>
                                ))}
                            </div>
                            <span style={{ fontSize: 13, color: "var(--text-muted)" }}>{book.rating} · {book.reviewCount.toLocaleString()} reviews</span>
                        </div>

                        {/* Tags */}
                        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24 }}>
                            {book.tags.map((tag) => (
                                <span key={tag} style={{
                                    padding: "4px 12px", borderRadius: 100, fontSize: 12,
                                    background: "var(--bg-elevated)", border: "1px solid var(--border)",
                                    color: "var(--text-secondary)",
                                }}>#{tag}</span>
                            ))}
                        </div>

                        {/* Actions ... */}
                        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                            <a href={`/search?q=${encodeURIComponent(book.title)}`} className="btn btn-primary">
                                📖 Read Summary
                            </a>
                            {isAuthenticated && (
                                <button
                                    id={`save-btn-${book.id}`}
                                    onClick={() => saved ? unsaveBook(book.id) : saveBook(book.id)}
                                    className={`btn ${saved ? "btn-outline" : "btn-ghost"}`}
                                >
                                    {saved ? "♥ Saved" : "♡ Save"}
                                </button>
                            )}
                            {isAuthenticated && user?.role === "admin" && (
                                <a href={`/admin?edit=${book.id}`} className="btn btn-ghost" style={{ borderColor: "var(--accent)", color: "var(--accent-light)" }}>
                                    🛠 Edit Book
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div style={{ padding: "40px", display: "grid", gridTemplateColumns: "1fr min(360px, 35%)", gap: 40 }}>
                {/* Left column */}
                <div>
                    {/* Short summary */}
                    <div style={{ marginBottom: 32, padding: "20px 24px", background: "var(--bg-elevated)", borderRadius: 16, borderLeft: "3px solid var(--accent)" }}>
                        <p style={{ fontSize: 16, color: "var(--text-secondary)", lineHeight: 1.8, fontStyle: "italic" }} className="serif">
                            &ldquo;{book.shortSummary}&rdquo;
                        </p>
                    </div>

                    {/* Full summary */}
                    <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16 }}>Full Summary</h2>
                    <div style={{ fontSize: 15, lineHeight: 1.9, color: "var(--text-secondary)", marginBottom: 40 }}>
                        {book.summary.split(". ").reduce((acc, sentence, i) => {
                            if (i % 4 === 0 && i > 0) acc.push(<br key={`br-${i}`} />);
                            if (sentence) acc.push(<span key={i}>{sentence}. </span>);
                            return acc;
                        }, [] as React.ReactNode[])}
                    </div>

                    {/* Audio player */}
                    <AudioPlayer bookTitle={book.title} />
                </div>

                {/* Right sidebar */}
                <div>
                    {/* Key Takeaways */}
                    <div className="card" style={{ padding: "24px", marginBottom: 24 }}>
                        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>⚡ Key Takeaways</h3>
                        <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
                            {book.keyTakeaways.map((point, i) => (
                                <li key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                                    <span style={{
                                        width: 22, height: 22, borderRadius: "50%", flexShrink: 0,
                                        background: "var(--accent-dim)", color: "var(--accent-light)",
                                        display: "flex", alignItems: "center", justifyContent: "center",
                                        fontSize: 11, fontWeight: 700,
                                    }}>{i + 1}</span>
                                    <span style={{ fontSize: 13, lineHeight: 1.5, color: "var(--text-secondary)" }}>{point}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* At a Glance */}
                    <div className="card" style={{ padding: "24px" }}>
                        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>📋 At a Glance</h3>
                        {[
                            { label: "Author", value: book.author },
                            { label: "Published", value: String(book.publishedYear) },
                            { label: "Pages", value: String(book.pages) },
                            { label: "Category", value: book.category },
                            { label: "Read time", value: `${book.readingTime} min` },
                        ].map(({ label, value }) => (
                            <div key={label} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid var(--border-subtle)" }}>
                                <span style={{ fontSize: 12, color: "var(--text-muted)" }}>{label}</span>
                                <span style={{ fontSize: 12, fontWeight: 500 }}>{value}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Related books */}
            {related.length > 0 && (
                <div className="section" style={{ paddingTop: 0 }}>
                    <div className="divider" style={{ marginBottom: 32 }} />
                    <div className="section-title">More in {book.category}</div>
                    <div className="scroll-rail">
                        {related.map((b) => <BookCard key={b.id} book={b} />)}
                    </div>
                </div>
            )}
        </div>
    );
}
