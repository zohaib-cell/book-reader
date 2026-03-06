"use client";
import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/app/context/AuthContext";
import { useTheme } from "@/app/context/ThemeContext";
import AuthModal from "@/app/components/AuthModal";

export default function TopBar() {
    const [query, setQuery] = useState("");
    const [showAuth, setShowAuth] = useState(false);
    const [showUserMenu, setShowUserMenu] = useState(false);
    const router = useRouter();
    const { theme, toggleTheme } = useTheme();
    const { isAuthenticated, user, isGuest, logout } = useAuth();
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
                setShowUserMenu(false);
            }
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (query.trim()) {
            router.push(`/search?q=${encodeURIComponent(query.trim())}`);
        }
    };

    return (
        <>
            <header className="app-topbar">
                <div style={{
                    display: "flex",
                    alignItems: "center",
                    height: "100%",
                    padding: "0 24px",
                    gap: "16px",
                }}>
                    {/* Logo */}
                    <a href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "10px", flexShrink: 0 }}>
                        <div style={{
                            width: 32, height: 32,
                            background: "linear-gradient(135deg, #7c6af7, #9d8fff)",
                            borderRadius: 8,
                            display: "flex", alignItems: "center", justifyContent: "center",
                            fontSize: 16,
                        }}>📖</div>
                        <span style={{ fontSize: 18, fontWeight: 700, letterSpacing: "-0.02em", color: "var(--text-primary)" }}>
                            Book<span style={{ color: "var(--accent-light)" }}>Brief</span>
                        </span>
                    </a>

                    {/* Search */}
                    <form onSubmit={handleSearch} style={{ flex: 1, maxWidth: 520, position: "relative" }}>
                        <span style={{
                            position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)",
                            color: "var(--text-muted)", fontSize: 14, pointerEvents: "none",
                        }}>🔍</span>
                        <input
                            id="main-search"
                            className="input"
                            type="text"
                            placeholder="Search any book title or author..."
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            style={{ paddingLeft: 36, paddingRight: 16 }}
                        />
                    </form>

                    {/* Right: auth */}
                    <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
                        {/* Theme Toggle */}
                        <button
                            onClick={toggleTheme}
                            id="theme-toggle"
                            className="btn btn-ghost btn-sm"
                            style={{ padding: "8px", borderRadius: "50%", width: "40px", height: "40px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px" }}
                            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                        >
                            {theme === "dark" ? "☀️" : "🌙"}
                        </button>

                        {isAuthenticated && user ? (
                            <div ref={menuRef} style={{ position: "relative" }}>
                                <button
                                    id="user-menu-btn"
                                    onClick={() => setShowUserMenu((v) => !v)}
                                    style={{
                                        display: "flex", alignItems: "center", gap: 8,
                                        background: "var(--bg-elevated)",
                                        border: "1px solid var(--border)",
                                        borderRadius: 100,
                                        padding: "6px 12px 6px 6px",
                                        cursor: "pointer",
                                        color: "var(--text-primary)",
                                    }}
                                >
                                    <div style={{
                                        width: 28, height: 28, borderRadius: "50%",
                                        background: "linear-gradient(135deg, var(--accent), var(--accent-light))",
                                        display: "flex", alignItems: "center", justifyContent: "center",
                                        fontSize: 12, fontWeight: 700,
                                        color: "white"
                                    }}>{user.name[0].toUpperCase()}</div>
                                    <span style={{ fontSize: 13, fontWeight: 500 }}>{user.name.split(" ")[0]}</span>
                                    {user.role === 'admin' && <span className="badge badge-accent" style={{ fontSize: '9px', padding: '1px 6px' }}>Admin</span>}
                                    <span style={{ fontSize: 10, color: "var(--text-muted)" }}>▾</span>
                                </button>
                                {showUserMenu && (
                                    <div className="card" style={{
                                        position: "absolute", right: 0, top: "calc(100% + 8px)",
                                        width: 180, padding: "8px 0",
                                        boxShadow: "0 16px 40px rgba(0,0,0,0.5)",
                                        zIndex: 200,
                                    }}>
                                        {user.role === 'admin' && (
                                            <a href="/admin" style={{ display: "block", padding: "10px 16px", fontSize: 13, color: "var(--accent-light)", textDecoration: "none" }}
                                                className="menu-item">🛠 Admin Panel</a>
                                        )}
                                        <a href="/library" style={{ display: "block", padding: "10px 16px", fontSize: 13, color: "var(--text-secondary)", textDecoration: "none" }}
                                            className="menu-item">📚 My Library</a>
                                        <div style={{ height: 1, background: "var(--border-subtle)", margin: "4px 0" }} />
                                        <button onClick={logout} style={{
                                            display: "block", width: "100%", padding: "10px 16px",
                                            fontSize: 13, color: "var(--rose)", background: "none",
                                            border: "none", cursor: "pointer", textAlign: "left",
                                        }}>Sign Out</button>
                                    </div>
                                )}
                            </div>
                        ) : isGuest ? (
                            <button id="topbar-login-btn" className="btn btn-outline btn-sm" onClick={() => setShowAuth(true)}>
                                Sign In
                            </button>
                        ) : (
                            <button id="topbar-get-started-btn" className="btn btn-primary btn-sm" onClick={() => setShowAuth(true)}>
                                Get Started
                            </button>
                        )}
                    </div>
                </div>
            </header>

            {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}

            <style>{`
        .menu-item:hover { background: var(--bg-elevated); color: var(--text-primary); }
      `}</style>
        </>
    );
}
