import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import { cn } from "@/lib/utils";

/**
 * Font choice:
 * - Inter is clean, readable, and excellent for calculators + SEO
 * - Removed Geist + Azeret to reduce font overhead
 */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

/**
 * SEO-first metadata (calculator authority friendly)
 * You will refine titles/descriptions per calculator page later
 */
export const metadata: Metadata = {
  title: {
    default: "Calculator Authority",
    template: "%s | Calculator Authority",
  },
  description:
    "Free, fast, and accurate calculators for finance, tax, real estate, energy, work, and unit conversions.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={cn(
          "min-h-screen bg-background antialiased flex flex-col",
          inter.variable
        )}
      >
        {/* Top navigation (categories + tabs later) */}
        <Navbar />

        {/* Main calculator content */}
        <main className="flex-1">{children}</main>

        {/* Global footer */}
        <Footer />
      </body>
    </html>
  );
}
