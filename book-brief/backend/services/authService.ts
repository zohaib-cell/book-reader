// ============================================================
// BookBrief — Auth Service (Mock Implementation)
// Architecture is production-ready for database integration
// ============================================================

import { User, AuthState } from "@/shared/types";

// ── Mock User Store ──────────────────────────────────────────
// Replace with: import { db } from '@/backend/db'
// and use db.users.findByEmail() etc.

const MOCK_USERS: User[] = [
    {
        id: "user-001",
        name: "Alex Morgan",
        email: "demo@bookbrief.io",
        role: "user",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
        savedBooks: ["book-001", "book-003", "book-007"],
        readingHistory: [
            { bookId: "book-001", viewedAt: new Date().toISOString() },
            { bookId: "book-005", viewedAt: new Date().toISOString() },
        ],
        preferences: {
            favoriteCategories: ["Self-Help", "Psychology"],
            darkMode: true,
        },
    },
    {
        id: "admin-001",
        name: "Zohaib",
        email: "zohaib", // Using 'zohaib' as the 'passcode' identifier
        role: "admin",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Zohaib",
        savedBooks: [],
        readingHistory: [],
        preferences: {
            favoriteCategories: [],
            darkMode: true,
        },
    },
];

export const ADMIN_CREDENTIALS = {
    passcode: "zohaib",
    password: "zau123456",
};

// In-memory session store — replace with JWT + DB in production
const sessions = new Map<string, string>(); // token → userId

function generateToken(): string {
    return `bb_${Math.random().toString(36).slice(2)}_${Date.now()}`;
}

// ── Auth Service ─────────────────────────────────────────────

export const authService = {
    /**
     * Login with email + password.
     * In production: hash password, query DB, issue JWT.
     */
    login: async (
        email: string,
        password: string
    ): Promise<{ token: string; user: User } | null> => {
        // Handle special admin login
        if (email === ADMIN_CREDENTIALS.passcode && password === ADMIN_CREDENTIALS.password) {
            const adminUser = MOCK_USERS.find(u => u.role === 'admin' && u.email === 'zohaib');
            if (adminUser) {
                const token = generateToken();
                sessions.set(token, adminUser.id);
                return { token, user: adminUser };
            }
        }

        const user = MOCK_USERS.find((u) => u.email === email);
        if (!user) return null;

        // In a real app, check password here
        const token = generateToken();
        sessions.set(token, user.id);
        return { token, user };
    },

    /**
     * Register new user.
     * In production: validate, hash password, persist to DB.
     */
    register: async (
        name: string,
        email: string,
        _password: string
    ): Promise<{ token: string; user: User } | null> => {
        const exists = MOCK_USERS.find((u) => u.email === email);
        if (exists) return null;

        const newUser: User = {
            id: `user-${Date.now()}`,
            name,
            email,
            role: "user",
            savedBooks: [],
            readingHistory: [],
            preferences: {
                favoriteCategories: [],
                darkMode: true,
            },
        };
        MOCK_USERS.push(newUser);
        const token = generateToken();
        sessions.set(token, newUser.id);
        return { token, user: newUser };
    },

    /**
     * Validate session token.
     * In production: verify JWT signature, check expiry.
     */
    validateToken: (token: string): User | null => {
        const userId = sessions.get(token);
        if (!userId) return null;
        return MOCK_USERS.find((u) => u.id === userId) || null;
    },

    logout: (token: string): void => {
        sessions.delete(token);
    },

    getUserById: (id: string): User | null =>
        MOCK_USERS.find((u) => u.id === id) || null,

    saveBook: (userId: string, bookId: string): boolean => {
        const user = MOCK_USERS.find((u) => u.id === userId);
        if (!user) return false;
        if (!user.savedBooks.includes(bookId)) {
            user.savedBooks.push(bookId);
        }
        return true;
    },

    unsaveBook: (userId: string, bookId: string): boolean => {
        const user = MOCK_USERS.find((u) => u.id === userId);
        if (!user) return false;
        user.savedBooks = user.savedBooks.filter((id) => id !== bookId);
        return true;
    },
};

// ── Demo credentials helper ──────────────────────────────────
export const DEMO_CREDENTIALS = {
    email: "demo@bookbrief.io",
    password: "demo1234",
};
