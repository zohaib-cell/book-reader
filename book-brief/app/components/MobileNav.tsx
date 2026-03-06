"use client";
import React from "react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import AuthModal from "@/app/components/AuthModal";
import { useAuth } from "@/app/context/AuthContext";

const NAV = [
    { icon: "🏠", label: "Home", href: "/" },
    { icon: "🔭", label: "Explore", href: "/explore" },
    { icon: "🔥", label: "Trending", href: "/trending" },
    { icon: "🗂️", label: "Categories", href: "/categories" },
];

export default function MobileNav() {
    const pathname = usePathname();
    const { isAuthenticated, isGuest } = useAuth();
    const [showAuth, setShowAuth] = useState(false);

    return (
        <>
            <nav className="mobile-nav">
                {NAV.map((item) => {
                    const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                    return (
                        <a
                            key={item.href}
                            href={item.href}
                            style={{
                                display: "flex", flexDirection: "column", alignItems: "center", gap: 2,
                                padding: "6px 12px",
                                color: active ? "var(--accent-light)" : "var(--text-muted)",
                                textDecoration: "none",
                                fontSize: 20,
                                transition: "color 0.15s",
                            }}
                        >
                            {item.icon}
                            <span style={{ fontSize: 9, fontWeight: active ? 600 : 400 }}>{item.label}</span>
                        </a>
                    );
                })}
                {!isAuthenticated && !isGuest && (
                    <button
                        onClick={() => setShowAuth(true)}
                        style={{
                            display: "flex", flexDirection: "column", alignItems: "center", gap: 2,
                            padding: "6px 12px",
                            color: "var(--text-muted)", background: "none", border: "none", cursor: "pointer",
                            fontSize: 20,
                        }}
                    >
                        👤
                        <span style={{ fontSize: 9 }}>Sign In</span>
                    </button>
                )}
            </nav>
            {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
        </>
    );
}
