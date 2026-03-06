"use client";
// ============================================================
// BookBrief — Auth Context & State Management
// ============================================================

import React, {
    createContext,
    useContext,
    useState,
    useEffect,
    useCallback,
} from "react";
import { User, AuthState } from "@/shared/types";
import { DEMO_CREDENTIALS } from "@/backend/services/authService";

interface AuthContextType extends AuthState {
    login: (email: string, password: string) => Promise<boolean>;
    register: (
        name: string,
        email: string,
        password: string
    ) => Promise<boolean>;
    logout: () => void;
    continueAsGuest: () => void;
    saveBook: (bookId: string) => void;
    unsaveBook: (bookId: string) => void;
    isBookSaved: (bookId: string) => boolean;
    demoCredentials: typeof DEMO_CREDENTIALS;
    error: string | null;
    isInitialized: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [authState, setAuthState] = useState<AuthState>({
        isAuthenticated: false,
        isGuest: false,
        user: null,
    });
    const [isInitialized, setIsInitialized] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Restore session on mount
    useEffect(() => {
        const token = localStorage.getItem("bb_token");
        const userJson = localStorage.getItem("bb_user");
        if (token && userJson) {
            try {
                const user = JSON.parse(userJson) as User;
                setAuthState({ isAuthenticated: true, isGuest: false, user });
            } catch {
                localStorage.removeItem("bb_token");
                localStorage.removeItem("bb_user");
            }
        } else if (localStorage.getItem("bb_guest") === "true") {
            setAuthState({ isAuthenticated: false, isGuest: true, user: null });
        }
        setIsInitialized(true);
    }, []);

    const login = useCallback(
        async (email: string, password: string): Promise<boolean> => {
            setError(null);
            try {
                const res = await fetch("/api/auth/login", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ email, password }),
                });
                if (!res.ok) {
                    const data = await res.json();
                    setError(data.error || "Login failed");
                    return false;
                }
                const { token, user } = await res.json();
                localStorage.setItem("bb_token", token);
                localStorage.setItem("bb_user", JSON.stringify(user));
                setAuthState({ isAuthenticated: true, isGuest: false, user });
                return true;
            } catch {
                setError("Network error. Please try again.");
                return false;
            }
        },
        []
    );

    const register = useCallback(
        async (
            name: string,
            email: string,
            password: string
        ): Promise<boolean> => {
            setError(null);
            try {
                const res = await fetch("/api/auth/register", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ name, email, password }),
                });
                if (!res.ok) {
                    const data = await res.json();
                    setError(data.error || "Registration failed");
                    return false;
                }
                const { token, user } = await res.json();
                localStorage.setItem("bb_token", token);
                localStorage.setItem("bb_user", JSON.stringify(user));
                setAuthState({ isAuthenticated: true, isGuest: false, user });
                return true;
            } catch {
                setError("Network error. Please try again.");
                return false;
            }
        },
        []
    );

    const logout = useCallback(() => {
        const token = localStorage.getItem("bb_token");
        if (token) {
            fetch("/api/auth/logout", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ token }),
            }).catch(() => { });
        }
        localStorage.removeItem("bb_token");
        localStorage.removeItem("bb_user");
        localStorage.removeItem("bb_guest");
        setAuthState({ isAuthenticated: false, isGuest: false, user: null });
    }, []);

    const continueAsGuest = useCallback(() => {
        localStorage.setItem("bb_guest", "true");
        setAuthState({ isAuthenticated: false, isGuest: true, user: null });
    }, []);

    const saveBook = useCallback((bookId: string) => {
        setAuthState((prev) => {
            if (!prev.user) return prev;
            const already = prev.user.savedBooks.includes(bookId);
            if (already) return prev;
            const updated = {
                ...prev.user,
                savedBooks: [...prev.user.savedBooks, bookId],
            };
            localStorage.setItem("bb_user", JSON.stringify(updated));
            return { ...prev, user: updated };
        });
    }, []);

    const unsaveBook = useCallback((bookId: string) => {
        setAuthState((prev) => {
            if (!prev.user) return prev;
            const updated = {
                ...prev.user,
                savedBooks: prev.user.savedBooks.filter((id) => id !== bookId),
            };
            localStorage.setItem("bb_user", JSON.stringify(updated));
            return { ...prev, user: updated };
        });
    }, []);

    const isBookSaved = useCallback(
        (bookId: string): boolean => {
            return authState.user?.savedBooks.includes(bookId) ?? false;
        },
        [authState.user]
    );

    return (
        <AuthContext.Provider
            value={{
                ...authState,
                login,
                register,
                logout,
                continueAsGuest,
                saveBook,
                unsaveBook,
                isBookSaved,
                demoCredentials: DEMO_CREDENTIALS,
                error,
                isInitialized,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth(): AuthContextType {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth must be used within AuthProvider");
    return ctx;
}
