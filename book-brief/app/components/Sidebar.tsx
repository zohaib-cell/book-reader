"use client";
import React from "react";
import { usePathname } from "next/navigation";
import { useAuth } from "@/app/context/AuthContext";

interface NavItem {
    id: string;
    label: string;
    icon: string;
    href: string;
    authRequired?: boolean;
}

const NAV_ITEMS: NavItem[] = [
    { id: "nav-home", label: "Home", icon: "🏠", href: "/" },
    { id: "nav-explore", label: "Explore", icon: "🔭", href: "/explore" },
    { id: "nav-trending", label: "Trending", icon: "🔥", href: "/trending" },
    { id: "nav-categories", label: "Categories", icon: "🗂️", href: "/categories" },
    { id: "nav-library", label: "My Library", icon: "📚", href: "/library", authRequired: true },
];

const CATEGORIES = [
    { label: "Self-Help", icon: "🌱", slug: "Self-Help" },
    { label: "Psychology", icon: "🧠", slug: "Psychology" },
    { label: "Business", icon: "💼", slug: "Business" },
    { label: "Finance", icon: "💰", slug: "Finance" },
    { label: "Science", icon: "🔬", slug: "Science" },
    { label: "History", icon: "🏛️", slug: "History" },
    { label: "Biography", icon: "👤", slug: "Biography" },
    { label: "Philosophy", icon: "💭", slug: "Philosophy" },
    { label: "Technology", icon: "💻", slug: "Technology" },
    { label: "Fiction", icon: "✨", slug: "Fiction" },
];

export default function Sidebar() {
    const pathname = usePathname();
    const { isAuthenticated, user } = useAuth();

    const isActive = (href: string) =>
        href === "/" ? pathname === "/" : pathname.startsWith(href);

    return (
        <aside className="app-sidebar" style={{ padding: "16px 0" }}>
            {/* Main nav */}
            <nav style={{ marginBottom: 24 }}>
                {NAV_ITEMS.filter((item) => !item.authRequired || isAuthenticated).map((item) => (
                    <a
                        key={item.id}
                        id={item.id}
                        href={item.href}
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 12,
                            padding: "10px 20px",
                            fontSize: 14,
                            fontWeight: isActive(item.href) ? 600 : 400,
                            color: isActive(item.href) ? "var(--text-primary)" : "var(--text-secondary)",
                            textDecoration: "none",
                            borderRadius: 0,
                            transition: "all 0.15s",
                            background: isActive(item.href)
                                ? "linear-gradient(90deg, var(--accent-dim), transparent)"
                                : "transparent",
                            borderLeft: isActive(item.href) ? "2px solid var(--accent)" : "2px solid transparent",
                        }}
                        className="sidebar-link"
                    >
                        <span style={{ fontSize: 16 }}>{item.icon}</span>
                        {item.label}
                    </a>
                ))}
            </nav>

            {/* Divider */}
            <div style={{ padding: "0 20px" }}>
                <div className="divider" style={{ margin: "0 0 16px 0" }} />
                <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: 12 }}>
                    Categories
                </p>
            </div>

            {/* Category links */}
            <div>
                {CATEGORIES.map((cat) => (
                    <a
                        key={cat.slug}
                        href={`/categories?cat=${encodeURIComponent(cat.slug)}`}
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 10,
                            padding: "8px 20px",
                            fontSize: 13,
                            color: "var(--text-secondary)",
                            textDecoration: "none",
                            transition: "color 0.15s",
                        }}
                        className="sidebar-cat-link"
                    >
                        <span style={{ fontSize: 14 }}>{cat.icon}</span>
                        {cat.label}
                    </a>
                ))}
            </div>

            {/* Admin section */}
            {isAuthenticated && user?.role === "admin" && (
                <div style={{ marginTop: 24 }}>
                    <div style={{ padding: "0 20px" }}>
                        <div className="divider" style={{ margin: "0 0 16px 0" }} />
                        <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--accent-light)", marginBottom: 12 }}>
                            Admin Tools
                        </p>
                    </div>
                    <a
                        href="/admin"
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 12,
                            padding: "10px 20px",
                            fontSize: 14,
                            fontWeight: isActive("/admin") ? 600 : 400,
                            color: isActive("/admin") ? "var(--accent-light)" : "var(--text-secondary)",
                            textDecoration: "none",
                            transition: "all 0.15s",
                            background: isActive("/admin")
                                ? "linear-gradient(90deg, var(--accent-dim), transparent)"
                                : "transparent",
                            borderLeft: isActive("/admin") ? "2px solid var(--accent)" : "2px solid transparent",
                        }}
                        className="sidebar-link"
                    >
                        <span style={{ fontSize: 16 }}>🛠️</span>
                        Admin Panel
                    </a>
                </div>
            )}

            {/* Footer */}
            <div style={{ padding: "24px 20px 0", marginTop: "auto" }}>
                <div className="divider" style={{ margin: "0 0 16px 0" }} />
                <p style={{ fontSize: 11, color: "var(--text-muted)", lineHeight: 1.6 }}>
                    BookBrief — Quiet library<br />for distracted minds.
                </p>
            </div>

            <style>{`
        .sidebar-link:hover { color: var(--text-primary); background: var(--bg-elevated) !important; border-left-color: var(--border) !important; }
        .sidebar-cat-link:hover { color: var(--text-primary); }
      `}</style>
        </aside>
    );
}
