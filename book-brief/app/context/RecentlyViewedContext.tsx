"use client";
// ============================================================
// BookBrief — Recently Viewed Context (Guest Session Storage)
// ============================================================

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "bb_recently_viewed";
const MAX_ITEMS = 10;

interface RecentlyViewedContextType {
    recentlyViewed: string[]; // book IDs
    addToRecentlyViewed: (bookId: string) => void;
    clearRecentlyViewed: () => void;
}

const RecentlyViewedContext = createContext<RecentlyViewedContextType | null>(null);

export function RecentlyViewedProvider({ children }: { children: React.ReactNode }) {
    const [recentlyViewed, setRecentlyViewed] = useState<string[]>([]);

    useEffect(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored) setRecentlyViewed(JSON.parse(stored));
        } catch { }
    }, []);

    const addToRecentlyViewed = useCallback((bookId: string) => {
        setRecentlyViewed((prev) => {
            const filtered = prev.filter((id) => id !== bookId);
            const updated = [bookId, ...filtered].slice(0, MAX_ITEMS);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
            return updated;
        });
    }, []);

    const clearRecentlyViewed = useCallback(() => {
        setRecentlyViewed([]);
        localStorage.removeItem(STORAGE_KEY);
    }, []);

    return (
        <RecentlyViewedContext.Provider value={{ recentlyViewed, addToRecentlyViewed, clearRecentlyViewed }}>
            {children}
        </RecentlyViewedContext.Provider>
    );
}

export function useRecentlyViewed() {
    const ctx = useContext(RecentlyViewedContext);
    if (!ctx) throw new Error("useRecentlyViewed must be used within RecentlyViewedProvider");
    return ctx;
}
