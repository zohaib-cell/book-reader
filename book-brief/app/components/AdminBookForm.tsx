"use client";
// ============================================================
// BookBrief — Admin Book Form
// ============================================================

import React, { useState } from "react";
import { Book, BookCategory } from "@/shared/types";

interface AdminBookFormProps {
    book: Book | null;
    onClose: () => void;
}

const CATEGORIES: BookCategory[] = [
    "Self-Help", "Business", "Science", "Philosophy", "History",
    "Psychology", "Biography", "Technology", "Fiction", "Finance"
];

export default function AdminBookForm({ book, onClose }: AdminBookFormProps) {
    const [formData, setFormData] = useState<Partial<Book>>(
        book || {
            title: "",
            author: "",
            coverImage: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=800",
            summary: "",
            shortSummary: "",
            category: "Self-Help",
            tags: [],
            readingTime: 10,
            pages: 200,
            publishedYear: new Date().getFullYear(),
            trending: false,
            featured: false,
            rating: 4.5,
            reviewCount: 0,
            keyTakeaways: [],
            audioAvailable: false,
        }
    );
    const [tagInput, setTagInput] = useState("");
    const [takeawayInput, setTakeawayInput] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        const val = type === "checkbox" ? (e.target as HTMLInputElement).checked : value;
        setFormData(prev => ({ ...prev, [name]: val }));
    };

    const addTag = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && tagInput.trim()) {
            e.preventDefault();
            if (!formData.tags?.includes(tagInput.trim())) {
                setFormData(prev => ({ ...prev, tags: [...(prev.tags || []), tagInput.trim()] }));
            }
            setTagInput("");
        }
    };

    const removeTag = (tag: string) => {
        setFormData(prev => ({ ...prev, tags: (prev.tags || []).filter(t => t !== tag) }));
    };

    const addTakeaway = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && takeawayInput.trim()) {
            e.preventDefault();
            setFormData(prev => ({ ...prev, keyTakeaways: [...(prev.keyTakeaways || []), takeawayInput.trim()] }));
            setTakeawayInput("");
        }
    };

    const removeTakeaway = (idx: number) => {
        setFormData(prev => ({ ...prev, keyTakeaways: (prev.keyTakeaways || []).filter((_, i) => i !== idx) }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError("");

        const method = book ? "PUT" : "POST";
        const url = book ? `/api/books/${book.id}` : "/api/books";
        const token = localStorage.getItem("bb_token");

        try {
            const res = await fetch(url, {
                method,
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify(formData)
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.error || "Failed to save book");
            }

            onClose();
        } catch (err: any) {
            setError(err.message);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
            {error && <div style={{ gridColumn: "1 / -1", padding: 12, background: "rgba(251, 113, 133, 0.1)", color: "var(--rose)", borderRadius: 8, fontSize: 13 }}>{error}</div>}

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div>
                    <label style={{ display: "block", marginBottom: 6, fontSize: 13, fontWeight: 600 }}>Book Title</label>
                    <input name="title" value={formData.title} onChange={handleChange} className="input" required placeholder="The Lean Startup" />
                </div>
                <div>
                    <label style={{ display: "block", marginBottom: 6, fontSize: 13, fontWeight: 600 }}>Author</label>
                    <input name="author" value={formData.author} onChange={handleChange} className="input" required placeholder="Eric Ries" />
                </div>
                <div>
                    <label style={{ display: "block", marginBottom: 6, fontSize: 13, fontWeight: 600 }}>Cover Image URL</label>
                    <input name="coverImage" value={formData.coverImage} onChange={handleChange} className="input" required />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    <div>
                        <label style={{ display: "block", marginBottom: 6, fontSize: 13, fontWeight: 600 }}>Category</label>
                        <select name="category" value={formData.category} onChange={handleChange} className="input" style={{ appearance: "auto" }}>
                            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                    </div>
                    <div>
                        <label style={{ display: "block", marginBottom: 6, fontSize: 13, fontWeight: 600 }}>Reading Time (min)</label>
                        <input name="readingTime" type="number" value={formData.readingTime} onChange={handleChange} className="input" />
                    </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    <div>
                        <label style={{ display: "block", marginBottom: 6, fontSize: 13, fontWeight: 600 }}>Pages</label>
                        <input name="pages" type="number" value={formData.pages} onChange={handleChange} className="input" />
                    </div>
                    <div>
                        <label style={{ display: "block", marginBottom: 6, fontSize: 13, fontWeight: 600 }}>Published Year</label>
                        <input name="publishedYear" type="number" value={formData.publishedYear} onChange={handleChange} className="input" />
                    </div>
                </div>
                <div style={{ display: "flex", gap: 24, marginTop: 8 }}>
                    <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", fontSize: 14 }}>
                        <input type="checkbox" name="trending" checked={formData.trending} onChange={handleChange} />
                        Trending
                    </label>
                    <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", fontSize: 14 }}>
                        <input type="checkbox" name="featured" checked={formData.featured} onChange={handleChange} />
                        Featured
                    </label>
                </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div>
                    <label style={{ display: "block", marginBottom: 6, fontSize: 13, fontWeight: 600 }}>Short Summary (One-liner)</label>
                    <textarea name="shortSummary" value={formData.shortSummary} onChange={handleChange} className="input" style={{ height: 60, resize: "none" }} placeholder="How constant innovation creates radically successful businesses." />
                </div>
                <div>
                    <label style={{ display: "block", marginBottom: 6, fontSize: 13, fontWeight: 600 }}>Full Summary (Markdown supported)</label>
                    <textarea name="summary" value={formData.summary} onChange={handleChange} className="input" style={{ height: 120, resize: "vertical" }} placeholder="Add a detailed summary..." />
                </div>
                <div>
                    <label style={{ display: "block", marginBottom: 6, fontSize: 13, fontWeight: 600 }}>Tags (Press Enter)</label>
                    <input value={tagInput} onChange={e => setTagInput(e.target.value)} onKeyDown={addTag} className="input" placeholder="Startup, Entrepreneurship..." />
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 8 }}>
                        {(formData.tags || []).map(t => (
                            <span key={t} className="badge badge-accent" style={{ cursor: "pointer" }} onClick={() => removeTag(t)}>{t} &times;</span>
                        ))}
                    </div>
                </div>
                <div>
                    <label style={{ display: "block", marginBottom: 6, fontSize: 13, fontWeight: 600 }}>Key Takeaways (Press Enter)</label>
                    <input value={takeawayInput} onChange={e => setTakeawayInput(e.target.value)} onKeyDown={addTakeaway} className="input" placeholder="Fail fast, Build-Measure-Learn..." />
                    <ul style={{ listStyle: "none", marginTop: 8, fontSize: 13, color: "var(--text-secondary)" }}>
                        {(formData.keyTakeaways || []).map((t, i) => (
                            <li key={i} style={{ marginBottom: 4, display: "flex", justifyContent: "space-between" }}>
                                • {t} <button type="button" onClick={() => removeTakeaway(i)} style={{ background: "none", border: "none", color: "var(--rose)", cursor: "pointer" }}>&times;</button>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div style={{ gridColumn: "1 / -1", display: "flex", justifyContent: "flex-end", gap: 12, marginTop: 12 }}>
                <button type="button" className="btn btn-ghost" onClick={onClose} disabled={isSubmitting}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                    {isSubmitting ? "Saving..." : book ? "Update Book" : "Add Book"}
                </button>
            </div>
        </form>
    );
}
