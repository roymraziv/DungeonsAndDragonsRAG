import type { Metadata } from "next";
import "./globals.css";
import { SessionProvider } from "@/components/auth/SessionProvider";

// Note: Using system font fallbacks for build compatibility
// Google Fonts (Cinzel, Spectral, Fira Code) can be added via CSS when network is available

export const metadata: Metadata = {
  title: "D&D 2nd Edition RAG",
  description: "ChatGPT-style conversational interface for querying D&D 2nd Edition content using RAG",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">
        <SessionProvider>{children}</SessionProvider>
      </body>
    </html>
  );
}
