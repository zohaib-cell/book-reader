// ============================================================
// BookBrief — Authentication API Routes
// POST /api/auth/login
// POST /api/auth/register
// POST /api/auth/logout
// ============================================================

import { NextRequest, NextResponse } from "next/server";
import { authService } from "@/backend/services/authService";

export async function POST(request: NextRequest) {
    const { pathname } = new URL(request.url);
    const action = pathname.split("/").pop(); // login | register | logout

    try {
        const body = await request.json();

        if (action === "login") {
            const { email, password } = body;
            if (!email || !password)
                return NextResponse.json(
                    { error: "Email and password required" },
                    { status: 400 }
                );

            const result = await authService.login(email, password);
            if (!result)
                return NextResponse.json(
                    { error: "Invalid credentials" },
                    { status: 401 }
                );

            return NextResponse.json({ token: result.token, user: result.user });
        }

        if (action === "register") {
            const { name, email, password } = body;
            if (!name || !email || !password)
                return NextResponse.json(
                    { error: "Name, email and password required" },
                    { status: 400 }
                );

            const result = await authService.register(name, email, password);
            if (!result)
                return NextResponse.json(
                    { error: "Email already in use" },
                    { status: 409 }
                );

            return NextResponse.json({ token: result.token, user: result.user });
        }

        if (action === "logout") {
            const { token } = body;
            if (token) authService.logout(token);
            return NextResponse.json({ success: true });
        }

        return NextResponse.json({ error: "Unknown action" }, { status: 404 });
    } catch (error) {
        console.error("[/api/auth]", error);
        return NextResponse.json(
            { error: "Authentication failed" },
            { status: 500 }
        );
    }
}
