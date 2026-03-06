"use client";
import React from "react";

// Audio player UI — DISABLED, Coming Soon
interface AudioPlayerProps {
    bookTitle?: string;
}

export default function AudioPlayer({ bookTitle }: AudioPlayerProps) {
    return (
        <div style={{ marginTop: 32 }}>
            {/* Coming Soon Banner */}
            <div style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "12px 16px",
                background: "var(--accent-dim)",
                borderRadius: "var(--radius-md)",
                border: "1px solid rgba(124, 106, 247, 0.3)",
                marginBottom: 16,
            }}>
                <span style={{ fontSize: 18 }}>🎙️</span>
                <div>
                    <p style={{ fontSize: 13, fontWeight: 600, color: "var(--accent-light)" }}>Audio Narration — Coming Soon</p>
                    <p style={{ fontSize: 12, color: "var(--text-muted)" }}>AI-powered audio narration will be available soon</p>
                </div>
            </div>

            {/* Disabled Player UI */}
            <div
                className="audio-player-disabled"
                style={{
                    background: "var(--bg-elevated)",
                    borderRadius: "var(--radius-lg)",
                    border: "1px solid var(--border-subtle)",
                    padding: "20px 24px",
                }}
                aria-disabled="true"
                aria-label="Audio player — coming soon"
            >
                {/* Track info */}
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
                    <div style={{
                        width: 44, height: 44, borderRadius: 8,
                        background: "linear-gradient(135deg, var(--accent), var(--accent-light))",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 20, flexShrink: 0,
                    }}>🎧</div>
                    <div>
                        <p style={{ fontSize: 13, fontWeight: 600, color: "var(--text-secondary)" }}>
                            {bookTitle ? `Summary: ${bookTitle}` : "Book Summary"}
                        </p>
                        <p style={{ fontSize: 11, color: "var(--text-muted)" }}>AI Narration • ~10 min</p>
                    </div>
                </div>

                {/* Progress bar */}
                <div style={{
                    height: 4,
                    background: "var(--border)",
                    borderRadius: 100,
                    marginBottom: 16,
                    position: "relative",
                    overflow: "hidden",
                }}>
                    <div style={{ width: "0%", height: "100%", background: "var(--accent)", borderRadius: 100 }} />
                </div>

                {/* Time */}
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
                    <span style={{ fontSize: 11, color: "var(--text-muted)" }}>0:00</span>
                    <span style={{ fontSize: 11, color: "var(--text-muted)" }}>--:--</span>
                </div>

                {/* Controls */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 24 }}>
                    {[
                        { icon: "⏮", label: "Previous", size: 14 },
                        { icon: "⏪", label: "Rewind 10s", size: 14 },
                        { icon: "▶", label: "Play", size: 18, primary: true },
                        { icon: "⏩", label: "Forward 10s", size: 14 },
                        { icon: "⏭", label: "Next", size: 14 },
                    ].map((ctrl) => (
                        <button
                            key={ctrl.label}
                            aria-label={ctrl.label}
                            disabled
                            style={{
                                width: ctrl.primary ? 44 : 32,
                                height: ctrl.primary ? 44 : 32,
                                borderRadius: "50%",
                                background: ctrl.primary ? "var(--accent)" : "var(--bg-card)",
                                border: ctrl.primary ? "none" : "1px solid var(--border)",
                                color: "var(--text-secondary)",
                                fontSize: ctrl.size,
                                display: "flex", alignItems: "center", justifyContent: "center",
                                cursor: "not-allowed",
                            }}
                        >
                            {ctrl.icon}
                        </button>
                    ))}
                </div>

                {/* Speed & Volume row */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 20 }}>
                    <button disabled style={{ fontSize: 11, color: "var(--text-muted)", background: "none", border: "1px solid var(--border)", borderRadius: 6, padding: "4px 10px", cursor: "not-allowed" }}>
                        1× Speed
                    </button>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <span style={{ fontSize: 13 }}>🔊</span>
                        <div style={{ width: 80, height: 4, background: "var(--border)", borderRadius: 100 }}>
                            <div style={{ width: "70%", height: "100%", background: "var(--text-muted)", borderRadius: 100 }} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
