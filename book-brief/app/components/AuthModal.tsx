"use client";
import React, { useState } from "react";
import { useAuth } from "@/app/context/AuthContext";
import { DEMO_CREDENTIALS } from "@/backend/services/authService";

interface AuthModalProps {
    onClose: () => void;
}

type Tab = "login" | "register";

export default function AuthModal({ onClose }: AuthModalProps) {
    const [tab, setTab] = useState<Tab>("login");
    const [loading, setLoading] = useState(false);
    const { login, register, continueAsGuest, error } = useAuth();

    const [form, setForm] = useState({ name: "", email: "", password: "" });

    const handleField = (field: string, value: string) =>
        setForm((prev) => ({ ...prev, [field]: value }));

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        const ok = await login(form.email, form.password);
        setLoading(false);
        if (ok) onClose();
    };

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        const ok = await register(form.name, form.email, form.password);
        setLoading(false);
        if (ok) onClose();
    };

    const handleGuest = () => {
        continueAsGuest();
        onClose();
    };

    const fillDemo = () => {
        setForm({ name: "", email: DEMO_CREDENTIALS.email, password: DEMO_CREDENTIALS.password });
        setTab("login");
    };

    return (
        <>
            {/* Backdrop & Wrapper */}
            <div
                style={{
                    position: "fixed", inset: 0, zIndex: 500,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    padding: "20px"
                }}
            >
                <div
                    onClick={onClose}
                    style={{
                        position: "absolute", inset: 0, background: "rgba(0,0,0,0.7)",
                        backdropFilter: "blur(8px)"
                    }}
                />

                {/* Modal */}
                <div
                    className="glass animate-fade-in"
                    style={{
                        position: "relative",
                        width: "100%", maxWidth: "440px",
                        maxHeight: "100%",
                        overflowY: "auto",
                        borderRadius: 24,
                        padding: "32px",
                        zIndex: 501,
                        boxShadow: "0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px var(--border)",
                    }}
                >
                    {/* Close */}
                    <button
                        id="auth-modal-close"
                        onClick={onClose}
                        style={{
                            position: "absolute", top: 16, right: 16,
                            width: 32, height: 32, borderRadius: "50%",
                            background: "var(--bg-elevated)", border: "1px solid var(--border)",
                            color: "var(--text-muted)", cursor: "pointer", fontSize: 14,
                            zIndex: 10,
                        }}
                    >✕</button>

                    {/* Header */}
                    <div style={{ textAlign: "center", marginBottom: 20 }}>
                        <div style={{ fontSize: 32, marginBottom: 8 }}>📖</div>
                        <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}>Welcome to BookBrief</h2>
                        <p style={{ fontSize: 13, color: "var(--text-muted)" }}>Your quiet library for distracted minds</p>
                    </div>

                    {/* Demo hints */}
                    <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 16 }}>
                        <div style={{
                            padding: "6px 12px", background: "var(--accent-dim)",
                            borderRadius: "var(--radius-md)", border: "1px solid rgba(124,106,247,0.2)",
                            display: "flex", justifyContent: "space-between", alignItems: "center",
                        }}>
                            <span style={{ fontSize: 11, color: "var(--text-secondary)" }}>
                                Tester: <strong style={{ color: "var(--accent-light)" }}>demo@bookbrief.io</strong>
                            </span>
                            <button type="button" onClick={() => { setForm({ name: "", email: "demo@bookbrief.io", password: "demo1234" }); setTab("login"); }} className="btn btn-sm" style={{
                                padding: "2px 8px", fontSize: 10, height: "auto",
                                background: "var(--accent-dim)", border: "1px solid var(--accent)",
                                color: "var(--accent-light)", cursor: "pointer", borderRadius: 6,
                            }}>Use</button>
                        </div>
                        <div style={{
                            padding: "6px 12px", background: "rgba(52, 211, 153, 0.08)",
                            borderRadius: "var(--radius-md)", border: "1px solid rgba(52, 211, 153, 0.2)",
                            display: "flex", justifyContent: "space-between", alignItems: "center",
                        }}>
                            <span style={{ fontSize: 11, color: "var(--emerald)" }}>
                                Admin: <strong style={{ color: "var(--emerald)" }}>zohaib / zau123456</strong>
                            </span>
                            <button type="button" onClick={() => { setForm({ name: "", email: "zohaib", password: "zau123456" }); setTab("login"); }} className="btn btn-sm" style={{
                                padding: "2px 8px", fontSize: 10, height: "auto",
                                background: "rgba(52, 211, 153, 0.1)", border: "1px solid var(--emerald)",
                                color: "var(--emerald)", cursor: "pointer", borderRadius: 6,
                            }}>Use</button>
                        </div>
                    </div>

                    {/* Tabs */}
                    <div style={{ display: "flex", background: "var(--bg-elevated)", borderRadius: "var(--radius-md)", padding: 4, marginBottom: 20 }}>
                        {(["login", "register"] as Tab[]).map((t) => (
                            <button
                                key={t}
                                id={`auth-tab-${t}`}
                                type="button"
                                onClick={() => setTab(t)}
                                style={{
                                    flex: 1, padding: "8px", fontSize: 13, fontWeight: 500,
                                    borderRadius: 8, border: "none", cursor: "pointer",
                                    background: tab === t ? "var(--bg-card)" : "transparent",
                                    color: tab === t ? "var(--text-primary)" : "var(--text-muted)",
                                    boxShadow: tab === t ? "0 2px 8px rgba(0,0,0,0.3)" : "none",
                                    transition: "all 0.2s",
                                }}
                            >
                                {t === "login" ? "Sign In" : "Create Account"}
                            </button>
                        ))}
                    </div>

                    {/* Error */}
                    {error && (
                        <div style={{
                            padding: "10px 14px", background: "rgba(251,113,133,0.1)",
                            border: "1px solid rgba(251,113,133,0.3)", borderRadius: "var(--radius-sm)",
                            color: "var(--rose)", fontSize: 13, marginBottom: 16,
                        }}>{error}</div>
                    )}

                    {/* Form */}
                    <form onSubmit={tab === "login" ? handleLogin : handleRegister}>
                        {tab === "register" && (
                            <div style={{ marginBottom: 12 }}>
                                <label style={{ fontSize: 12, color: "var(--text-muted)", display: "block", marginBottom: 6 }}>Full Name</label>
                                <input
                                    id="auth-name"
                                    className="input"
                                    type="text"
                                    placeholder="Your name"
                                    value={form.name}
                                    onChange={(e) => handleField("name", e.target.value)}
                                    required
                                />
                            </div>
                        )}

                        <div style={{ marginBottom: 12 }}>
                            <label style={{ fontSize: 12, color: "var(--text-muted)", display: "block", marginBottom: 6 }}>Email or Passcode</label>
                            <input
                                id="auth-email"
                                className="input"
                                type="text"
                                placeholder="you@email.com or admin ID"
                                value={form.email}
                                onChange={(e) => handleField("email", e.target.value)}
                                required
                            />
                        </div>

                        <div style={{ marginBottom: 20 }}>
                            <label style={{ fontSize: 12, color: "var(--text-muted)", display: "block", marginBottom: 6 }}>Password</label>
                            <input
                                id="auth-password"
                                className="input"
                                type="password"
                                placeholder="••••••••"
                                value={form.password}
                                onChange={(e) => handleField("password", e.target.value)}
                                required
                                minLength={6}
                            />
                        </div>

                        <button
                            id="auth-submit-btn"
                            type="submit"
                            className="btn btn-primary"
                            disabled={loading}
                            style={{ width: "100%", justifyContent: "center", fontSize: 14, padding: "12px" }}
                        >
                            {loading ? "Please wait…" : tab === "login" ? "Sign In" : "Create Account"}
                        </button>
                    </form>

                    {/* Divider */}
                    <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "16px 0" }}>
                        <div className="divider" style={{ flex: 1, margin: 0 }} />
                        <span style={{ fontSize: 12, color: "var(--text-muted)" }}>or</span>
                        <div className="divider" style={{ flex: 1, margin: 0 }} />
                    </div>

                    {/* Guest */}
                    <button
                        id="auth-guest-btn"
                        type="button"
                        onClick={handleGuest}
                        className="btn btn-ghost"
                        style={{ width: "100%", justifyContent: "center", fontSize: 14, padding: "12px" }}
                    >
                        👤 Continue as Guest
                    </button>

                    <p style={{ fontSize: 11, color: "var(--text-muted)", textAlign: "center", marginTop: 12 }}>
                        Guest users can search and explore but cannot save books.
                    </p>
                </div>
            </div>
        </>
    );
}
