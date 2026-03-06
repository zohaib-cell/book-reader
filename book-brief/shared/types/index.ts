// ============================================================
// BookBrief — Shared Type Definitions
// ============================================================

export interface Book {
    id: string;
    title: string;
    author: string;
    coverImage: string;
    summary: string;
    shortSummary: string;
    category: BookCategory;
    tags: string[];
    readingTime: number; // in minutes
    pages: number;
    publishedYear: number;
    trending: boolean;
    featured: boolean;
    rating: number; // 1–5
    reviewCount: number;
    keyTakeaways: string[];
    audioAvailable: boolean; // always false for now — coming soon
}

export type BookCategory =
    | "Self-Help"
    | "Business"
    | "Science"
    | "Philosophy"
    | "History"
    | "Psychology"
    | "Biography"
    | "Technology"
    | "Fiction"
    | "Finance";

export interface User {
    id: string;
    name: string;
    email: string;
    avatar?: string;
    role: "admin" | "user";
    savedBooks: string[]; // book IDs
    readingHistory: ReadingHistoryEntry[];
    preferences: UserPreferences;
}

export interface ReadingHistoryEntry {
    bookId: string;
    viewedAt: string; // ISO date string
}

export interface UserPreferences {
    favoriteCategories: BookCategory[];
    darkMode: boolean;
}

export interface SearchResult {
    books: Book[];
    query: string;
    totalCount: number;
    fromCache: boolean;
}

export interface SummaryRequest {
    bookTitle: string;
    author?: string;
}

export interface SummaryResponse {
    summary: string;
    keyTakeaways: string[];
    readingTime: number;
    source: "cache" | "ai" | "mock";
}

export interface AuthState {
    isAuthenticated: boolean;
    isGuest: boolean;
    user: User | null;
}

export interface AudioPlayerState {
    isAvailable: boolean;
    isPlaying: boolean;
    currentTime: number;
    duration: number;
    comingSoon: true;
}

export interface CategoryCard {
    name: BookCategory;
    icon: string;
    color: string;
    count: number;
}
