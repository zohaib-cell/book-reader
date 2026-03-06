"use client";
import React from "react";
import { BookCategory } from "@/shared/types";
import { useRouter } from "next/navigation";

interface CategoryCardProps {
    name: BookCategory;
    icon: string;
    color: string;
    count: number;
}

const CATEGORIES: CategoryCardProps[] = [
    { name: "Self-Help", icon: "🌱", color: "#4ade80", count: 4 },
    { name: "Psychology", icon: "🧠", color: "#818cf8", count: 2 },
    { name: "Business", icon: "💼", color: "#fb923c", count: 4 },
    { name: "Finance", icon: "💰", color: "#fbbf24", count: 1 },
    { name: "Science", icon: "🔬", color: "#34d399", count: 1 },
    { name: "History", icon: "🏛️", color: "#c084fc", count: 1 },
    { name: "Biography", icon: "👤", color: "#60a5fa", count: 2 },
    { name: "Philosophy", icon: "💭", color: "#f472b6", count: 3 },
    { name: "Technology", icon: "💻", color: "#22d3ee", count: 1 },
    { name: "Fiction", icon: "✨", color: "#fb7185", count: 1 },
];

export { CATEGORIES };

export default function CategoryGrid() {
    const router = useRouter();

    return (
        <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
            gap: 16,
        }}>
            {CATEGORIES.map((cat) => (
                <div
                    key={cat.name}
                    onClick={() => router.push(`/categories?cat=${encodeURIComponent(cat.name)}`)}
                    style={{
                        background: "var(--bg-card)",
                        border: "1px solid var(--border-subtle)",
                        borderRadius: "var(--radius-lg)",
                        padding: "20px 16px",
                        cursor: "pointer",
                        transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
                        position: "relative",
                        overflow: "hidden",
                    }}
                    className="category-card"
                >
                    {/* Glow blob */}
                    <div style={{
                        position: "absolute",
                        top: -20, right: -20,
                        width: 80, height: 80,
                        borderRadius: "50%",
                        background: cat.color,
                        opacity: 0.08,
                        filter: "blur(20px)",
                        pointerEvents: "none",
                    }} />

                    <div style={{ fontSize: 28, marginBottom: 10 }}>{cat.icon}</div>
                    <p style={{ fontSize: 13, fontWeight: 600, color: "var(--text-primary)", marginBottom: 4 }}>{cat.name}</p>
                    <p style={{ fontSize: 11, color: "var(--text-muted)" }}>{cat.count} summaries</p>

                    {/* Bottom accent line */}
                    <div style={{
                        position: "absolute", bottom: 0, left: 0, right: 0, height: 2,
                        background: cat.color, opacity: 0.5,
                    }} />
                </div>
            ))}

            <style>{`
        .category-card:hover {
          border-color: var(--border) !important;
          transform: translateY(-3px);
          box-shadow: 0 16px 40px rgba(0,0,0,0.4);
        }
      `}</style>
        </div>
    );
}
