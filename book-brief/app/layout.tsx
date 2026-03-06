import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/app/context/AuthContext";
import { ThemeProvider } from "@/app/context/ThemeContext";
import { RecentlyViewedProvider } from "@/app/context/RecentlyViewedContext";
import TopBar from "@/app/components/TopBar";
import Sidebar from "@/app/components/Sidebar";
import MobileNav from "@/app/components/MobileNav";

export const metadata: Metadata = {
  title: "BookBrief — Summaries for Distracted Minds",
  description:
    "Discover and read high-quality book summaries in minutes. BookBrief brings you the best ideas from the world's most influential books — curated, concise, and beautifully presented.",
  keywords: ["book summaries", "reading", "knowledge", "books", "quick reads"],
  authors: [{ name: "BookBrief" }],
  openGraph: {
    title: "BookBrief — Summaries for Distracted Minds",
    description: "Your quiet digital library. Discover book summaries in minutes.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          <AuthProvider>
            <RecentlyViewedProvider>
              <div className="app-layout">
                <TopBar />
                <Sidebar />
                <main className="app-main">{children}</main>
              </div>
              <MobileNav />
            </RecentlyViewedProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
