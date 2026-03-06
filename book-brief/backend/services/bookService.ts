// ============================================================
// BookBrief — Book Service (Mock Implementation)
// ============================================================

import { Book, BookCategory } from "@/shared/types";
import booksData from "@/shared/data/books.json";

// In-memory store for books to allow add/edit during the session
let mockBooks: Book[] = [...(booksData as Book[])];

export const bookService = {
    getAll: async () => {
        return mockBooks;
    },

    getById: async (id: string) => {
        return mockBooks.find((b) => b.id === id) || null;
    },

    addBook: async (book: Omit<Book, "id">) => {
        const newBook: Book = {
            ...book,
            id: `book-${Math.random().toString(36).slice(2, 9)}`,
        };
        mockBooks = [newBook, ...mockBooks];
        return newBook;
    },

    updateBook: async (id: string, updates: Partial<Book>) => {
        const index = mockBooks.findIndex((b) => b.id === id);
        if (index === -1) return null;

        mockBooks[index] = { ...mockBooks[index], ...updates };
        return mockBooks[index];
    },

    deleteBook: async (id: string) => {
        const initialLength = mockBooks.length;
        mockBooks = mockBooks.filter((b) => b.id !== id);
        return mockBooks.length < initialLength;
    },

    search: async (options: {
        query?: string;
        category?: BookCategory;
        trending?: boolean;
        featured?: boolean;
        limit?: number;
    }) => {
        let results = [...mockBooks];

        if (options.query) {
            const q = options.query.toLowerCase();
            results = results.filter(
                (b) =>
                    b.title.toLowerCase().includes(q) ||
                    b.author.toLowerCase().includes(q) ||
                    b.summary.toLowerCase().includes(q) ||
                    b.category.toLowerCase().includes(q) ||
                    b.tags.some((t) => t.toLowerCase().includes(q))
            );
        }

        if (options.category) {
            results = results.filter((b) => b.category === options.category);
        }

        if (options.trending !== undefined) {
            results = results.filter((b) => b.trending === options.trending);
        }

        if (options.featured !== undefined) {
            results = results.filter((b) => b.featured === options.featured);
        }

        if (options.limit) {
            results = results.slice(0, options.limit);
        }

        return results;
    },
};
