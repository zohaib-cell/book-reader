"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useAuth } from "@/app/context/AuthContext";
import { useRouter, useSearchParams } from "next/navigation";
import { Book, BookCategory } from "@/shared/types";
import AdminBookForm from "@/app/components/AdminBookForm";

export const dynamic = "force-dynamic";

// ✅ We moved useSearchParams into its own separate component
function AdminPageContent() {
    const { user, isAuthenticated, isInitialized } = useAuth();
    const router = useRouter();
    const searchParams = useSearchParams();
    const editId = searchParams.get("edit");

    const [books, setBooks] = useState<Book[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [editingBook, setEditingBook] = useState<Book | null>(null);
    const [showForm, setShowForm] = useState(false);

    useEffect(() => {
        if (!isInitialized) return;
        if (isAuthenticated && user?.role === "admin") {
            fetchBooks();
        }
    }, [isAuthenticated, user, isInitialized]);

    useEffect(() => {
        if (editId && books.length > 0) {
            const bookToEdit = books.find(b => b.id === editId);
            if (bookToEdit) {
                setEditingBook(bookToEdit);
                setShowForm(true);
            }
        }
    }, [editId, books]);

    const fetchBooks = async () => {
        setIsLoading(true);
        try {
            const res = await fetch("/api/books");
            const data = await res.json();
            setBooks(data.books);
        } catch (error) {
            console.error("Failed to fetch books", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleAddBook = () => {
        setEditingBook(null);
        setShowForm(true);
    };

    const handleEditBook = (book: Book) => {
        setEditingBook(book);
        setShowForm(true);
    };

    const handleFormClose = () => {
        setShowForm(false);
        setEditingBook(null);
        fetchBooks();
    };

    if (!isInitialized) return null;

    if (!isAuthenticated || user?.role !== "admin") {
        return (
            <div style={{ padding: "80px", textAlign: "center" }}>
                <div style={{ fontSize: 64, marginBottom: 20 }}>🔒</div>
                <h1 className="serif" style={{ fontSize: 32, fontWeight: 700, marginBottom: 12 }}>Access Denied</h1>
                <p style={{ color: "var(--text-secondary)", marginBottom: 24 }}>You do not have the required permissions to view this page.</p>
                <a href="/" className="btn btn-primary">Return to Library</a>
            </div>
        );
    }

    return (
        <div className="section animate-fade-in">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
                <div>
                    <h1 className="serif" style={{ fontSize: 32, marginBottom: 8 }}>Admin Dashboard</h1>
                    <p style={{ color: "var(--text-secondary)" }}>Manage the BookBrief library</p>
                </div>
                <button className="btn btn-primary" onClick={handleAddBook}>
                    <span>+</span> Add New Book
                </button>
            </div>

            <div className="card" style={{ overflow: "hidden" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
                    <thead style={{ background: "var(--bg-elevated)", color: "var(--text-muted)", textTransform: "uppercase", fontSize: 11, fontWeight: 700 }}>
                        <tr>
                            <th style={{ padding: "16px 24px", textAlign: "left" }}>Book Title</th>
                            <th style={{ padding: "16px 24px", textAlign: "left" }}>Category</th>
                            <th style={{ padding: "16px 24px", textAlign: "left" }}>Author</th>
                            <th style={{ padding: "16px 24px", textAlign: "left" }}>Status</th>
                            <th style={{ padding: "16px 24px", textAlign: "right" }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {isLoading ? (
                            <tr>
                                <td colSpan={5} style={{ padding: 48, textAlign: "center", color: "var(--text-muted)" }}>Loading books...</td>
                            </tr>
                        ) : books.map((book) => (
                            <tr key={book.id} style={{ borderBottom: "1px solid var(--border-subtle)" }}>
                                <td style={{ padding: "16px 24px" }}>
                                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                                        <img src={book.coverImage} alt={book.title} style={{ width: 32, height: 48, objectFit: "cover", borderRadius: 4 }} />
                                        <span style={{ fontWeight: 600 }}>{book.title}</span>
                                    </div>
                                </td>
                                <td style={{ padding: "16px 24px" }}>
                                    <span className="badge badge-accent">{book.category}</span>
                                </td>
                                <td style={{ padding: "16px 24px", color: "var(--text-secondary)" }}>{book.author}</td>
                                <td style={{ padding: "16px 24px" }}>
                                    <div style={{ display: "flex", gap: 8 }}>
                                        {book.trending && <span className="badge badge-amber" style={{ fontSize: 9 }}>Trending</span>}
                                        {book.featured && <span className="badge badge-emerald" style={{ fontSize: 9 }}>Featured</span>}
                                    </div>
                                </td>
                                <td style={{ padding: "16px 24px", textAlign: "right" }}>
                                    <button className="btn btn-ghost btn-sm" onClick={() => handleEditBook(book)}>Edit</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {showForm && (
                <div style={{
                    position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
                    background: "rgba(0,0,0,0.8)", backdropFilter: "blur(8px)",
                    zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center",
                    padding: 20
                }}>
                    <div className="card" style={{ width: "100%", maxWidth: 800, maxHeight: "90vh", overflowY: "auto", position: "relative", padding: 32 }}>
                        <button
                            onClick={() => setShowForm(false)}
                            style={{ position: "absolute", right: 24, top: 24, background: "none", border: "none", color: "var(--text-muted)", fontSize: 24, cursor: "pointer" }}
                        >&times;</button>
                        <h2 className="serif" style={{ marginBottom: 24 }}>{editingBook ? "Edit Book" : "Add New Book"}</h2>
                        <AdminBookForm book={editingBook} onClose={handleFormClose} />
                    </div>
                </div>
            )}
        </div>
    );
}

// ✅ Main export wraps everything in Suspense
export default function AdminPage() {
    return (
        <Suspense fallback={<div style={{ padding: 80, textAlign: "center" }}>Loading...</div>}>
            <AdminPageContent />
        </Suspense>
    );
}