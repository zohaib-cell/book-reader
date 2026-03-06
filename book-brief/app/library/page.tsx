"use client";
import React, { useEffect, useState } from "react";
import { useAuth } from "@/app/context/AuthContext";
import { useRecentlyViewed } from "@/app/context/RecentlyViewedContext";
import { Book } from "@/shared/types";
import BookCard from "@/app/components/BookCard";
import AuthModal from "@/app/components/AuthModal";

export default function LibraryPage() {
    const { isAuthenticated, user } = useAuth();
    const { recentlyViewed } = useRecentlyViewed();
    const [savedBooks, setSavedBooks] = useState<Book[]>([]);
    const [recentBooks, setRecentBooks] = useState<Book[]>([]);
    const [loading, setLoading] = useState(true);
    const [showAuth, setShowAuth] = useState(false);

    useEffect(() => {
        const fetchBooks = async () => {
            setLoading(true);
            try {
                // Fetch saved books
                if (user?.savedBooks?.length) {
                    const results = await Promise.all(
                        user.savedBooks.map((id) => fetch(`/api/books/${id}`).then((r) => r.ok ? r.json() : null))
                    );
                    setSavedBooks(results.filter(Boolean) as Book[]);
                }

                // Fetch recently viewed
                if (recentlyViewed.length) {
                    const results = await Promise.all(
                        recentlyViewed.slice(0, 8).map((id) => fetch(`/api/books/${id}`).then((r) => r.ok ? r.json() : null))
                    );
                    setRecentBooks(results.filter(Boolean) as Book[]);
                }
            } finally {
                setLoading(false);
            }
        };
        fetchBooks();
    }, [user?.savedBooks, recentlyViewed]);

    if (!isAuthenticated) {
        return (
            <div style={{ padding: "80px 40px", textAlign: "center" }}>
                <div style={{ fontSize: 64, marginBottom: 20 }}>🔒</div>
                <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 12 }}>Sign in to access your Library</h1>
                <p style={{ color: "var(--text-muted)", marginBottom: 32, maxWidth: 400, margin: "0 auto 32px" }}>
                    Create an account to save books, track your reading history, and get personalized recommendations.
                </p>
                <button className="btn btn-primary btn-lg" onClick={() => setShowAuth(true)}>Sign In / Create Account</button>
                {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
            </div>
        );
    }

    return (
        <div className="animate-fade-in">
            {/* Header */}
            <div style={{
                padding: "48px 40px 40px",
                background: "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(124,106,247,0.08), transparent)",
                borderBottom: "1px solid var(--border-subtle)",
            }}>
                <div className="badge badge-accent" style={{ marginBottom: 16 }}>📚 My Library</div>
                <h1 style={{ fontSize: 36, fontWeight: 800, letterSpacing: "-0.02em", marginBottom: 8 }}>
                    {user?.name}&apos;s Library
                </h1>
                <p style={{ color: "var(--text-muted)", fontSize: 15 }}>
                    {savedBooks.length} saved books · {recentlyViewed.length} recently viewed
                </p>
            </div>

            {/* Saved Books */}
            <div className="section">
                <div className="section-title">♥ Saved Books</div>

                {loading ? (
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 16 }}>
                        {[...Array(3)].map((_, i) => <div key={i} className="skeleton" style={{ height: 140, borderRadius: 12 }} />)}
                    </div>
                ) : savedBooks.length > 0 ? (
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 16 }}>
                        {savedBooks.map((book) => <BookCard key={book.id} book={book} variant="wide" />)}
                    </div>
                ) : (
                    <div style={{
                        padding: "40px", textAlign: "center",
                        background: "var(--bg-card)", borderRadius: 16,
                        border: "1px dashed var(--border)",
                    }}>
                        <div style={{ fontSize: 48, marginBottom: 12 }}>♡</div>
                        <p style={{ color: "var(--text-muted)", marginBottom: 16 }}>No saved books yet</p>
                        <a href="/explore" className="btn btn-outline btn-sm">Explore Books</a>
                    </div>
                )}
            </div>

            {/* Recently Viewed */}
            {recentBooks.length > 0 && (
                <div className="section" style={{ paddingTop: 0 }}>
                    <div className="divider" />
                    <div className="section-title">🕐 Recently Viewed</div>
                    <div className="scroll-rail">
                        {recentBooks.map((book) => <BookCard key={book.id} book={book} />)}
                    </div>
                </div>
            )}

            {/* Preferences */}
            {(user?.preferences?.favoriteCategories?.length ?? 0) > 0 && (
                <div className="section" style={{ paddingTop: 0 }}>
                    <div className="divider" />
                    <div className="section-title">🎯 Your Preferences</div>
                    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                        {user?.preferences?.favoriteCategories?.map((cat) => (
                            <a key={cat} href={`/categories?cat=${encodeURIComponent(cat)}`}>
                                <span className="badge badge-accent" style={{ fontSize: 12, padding: "6px 14px", cursor: "pointer" }}>
                                    {cat}
                                </span>
                            </a>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
