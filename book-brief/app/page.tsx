"use client";
import React, { useEffect, useState, useCallback } from "react";
import BookCard from "@/app/components/BookCard";
import CategoryGrid from "@/app/components/CategoryGrid";
import AuthModal from "@/app/components/AuthModal";
import { useAuth } from "@/app/context/AuthContext";
import { Book } from "@/shared/types";

export default function HomePage() {
  const { isAuthenticated, isGuest, user } = useAuth();
  const [trending, setTrending] = useState<Book[]>([]);
  const [featured, setFeatured] = useState<Book[]>([]);
  const [allBooks, setAllBooks] = useState<Book[]>([]);
  const [showAuth, setShowAuth] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchBooks = useCallback(async () => {
    try {
      const [tRes, fRes, aRes] = await Promise.all([
        fetch("/api/books?trending=true"),
        fetch("/api/books?featured=true"),
        fetch("/api/books?limit=20"),
      ]);
      const [tData, fData, aData] = await Promise.all([tRes.json(), fRes.json(), aRes.json()]);
      setTrending(tData.books);
      setFeatured(fData.books);
      setAllBooks(aData.books);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchBooks(); }, [fetchBooks]);

  const showLanding = !isAuthenticated && !isGuest;

  return (
    <div className="animate-fade-in">
      {/* Hero / Landing */}
      {showLanding && (
        <div style={{
          padding: "80px 40px 60px",
          textAlign: "center",
          background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(124,106,247,0.12), transparent)",
          borderBottom: "1px solid var(--border-subtle)",
          marginBottom: 8,
        }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            padding: "6px 16px",
            background: "var(--accent-dim)",
            borderRadius: 100,
            border: "1px solid rgba(124,106,247,0.3)",
            marginBottom: 24,
            fontSize: 12, color: "var(--accent-light)", fontWeight: 600,
          }}>
            ✨ A quiet library for distracted minds
          </div>

          <h1 style={{ fontSize: "clamp(36px, 6vw, 64px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: 20 }}>
            Read Less.<br />
            <span className="gradient-text">Learn More.</span>
          </h1>

          <p style={{ fontSize: 18, color: "var(--text-secondary)", maxWidth: 480, margin: "0 auto 36px", lineHeight: 1.7 }}>
            Get the core ideas from the world&apos;s best books in minutes —
            clear, beautiful, and designed for busy minds.
          </p>

          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <button id="hero-get-started" className="btn btn-primary btn-lg" onClick={() => setShowAuth(true)}>
              🚀 Get Started Free
            </button>
            <button id="hero-guest" className="btn btn-ghost btn-lg" onClick={() => setShowAuth(true)}>
              👤 Continue as Guest
            </button>
          </div>

          {/* Stats */}
          <div style={{ display: "flex", gap: 40, justifyContent: "center", marginTop: 56, flexWrap: "wrap" }}>
            {[
              { label: "Books summarized", value: "20+" },
              { label: "Average read time", value: "12 min" },
              { label: "Categories", value: "10" },
              { label: "Key takeaways each", value: "5" },
            ].map((stat) => (
              <div key={stat.label} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 28, fontWeight: 800, color: "var(--accent-light)", letterSpacing: "-0.02em" }}>{stat.value}</div>
                <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Logged in greeting */}
      {isAuthenticated && user && (
        <div style={{ padding: "32px 32px 0" }}>
          <h1 style={{ fontSize: 28, fontWeight: 700, letterSpacing: "-0.02em", marginBottom: 4 }}>
            Good evening, {user.name.split(" ")[0]} 👋
          </h1>
          <p style={{ color: "var(--text-muted)", fontSize: 15 }}>What would you like to explore today?</p>
        </div>
      )}

      {isGuest && (
        <div style={{ padding: "32px 32px 0" }}>
          <h1 style={{ fontSize: 28, fontWeight: 700, letterSpacing: "-0.02em", marginBottom: 4 }}>
            Welcome to BookBrief 📖
          </h1>
          <p style={{ color: "var(--text-muted)", fontSize: 15 }}>Explore our library. <button onClick={() => setShowAuth(true)} style={{ color: "var(--accent-light)", background: "none", border: "none", cursor: "pointer", fontSize: 15, fontWeight: 500 }}>Sign up</button> to save books.</p>
        </div>
      )}

      {/* Skeleton loader */}
      {loading && (
        <div className="section">
          <div className="skeleton" style={{ height: 24, width: 200, marginBottom: 20 }} />
          <div style={{ display: "flex", gap: 16 }}>
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="skeleton" style={{ width: 180, height: 280, borderRadius: 12, flexShrink: 0 }} />
            ))}
          </div>
        </div>
      )}

      {!loading && (
        <>
          {/* Trending Section */}
          <div className="section" style={{ paddingBottom: 0 }}>
            <div className="section-title">
              <span style={{ fontSize: 20 }}>🔥</span> Trending Now
              <a href="/trending" style={{ marginLeft: "auto", fontSize: 12, color: "var(--accent-light)", textDecoration: "none", fontWeight: 400 }}>See all →</a>
            </div>
            <div className="scroll-rail">
              {trending.map((book) => <BookCard key={book.id} book={book} />)}
            </div>
          </div>

          {/* Featured Section */}
          <div className="section" style={{ paddingBottom: 0 }}>
            <div className="section-title">
              <span style={{ fontSize: 20 }}>⭐</span> Editor's Picks
              <a href="/explore" style={{ marginLeft: "auto", fontSize: 12, color: "var(--accent-light)", textDecoration: "none", fontWeight: 400 }}>Explore all →</a>
            </div>
            <div className="scroll-rail">
              {featured.map((book) => <BookCard key={book.id} book={book} />)}
            </div>
          </div>

          {/* All Books Grid */}
          <div className="section" style={{ paddingBottom: 0 }}>
            <div className="section-title">
              <span style={{ fontSize: 20 }}>📚</span> All Summaries
            </div>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
              gap: 16,
            }}>
              {allBooks.map((book) => <BookCard key={book.id} book={book} variant="wide" />)}
            </div>
          </div>

          {/* Categories */}
          <div className="section">
            <div className="section-title">
              <span style={{ fontSize: 20 }}>🗂️</span> Browse by Category
              <a href="/categories" style={{ marginLeft: "auto", fontSize: 12, color: "var(--accent-light)", textDecoration: "none", fontWeight: 400 }}>All categories →</a>
            </div>
            <CategoryGrid />
          </div>
        </>
      )}

      {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
    </div>
  );
}
