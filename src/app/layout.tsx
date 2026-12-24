import type { Metadata } from "next";
import { Inter, IBM_Plex_Mono } from "next/font/google";
import { themeScript } from "@/site/home/themeScript";
import "../styles/generated/tokens.css";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Canter — The AI-ready design system for data-heavy apps",
  description: "Components, patterns and templates that designers and AI can both build from. Starting with sales.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plexMono.variable}`}
      // themeScript may set data-theme here before React starts.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        className="antialiased"
        style={{
          fontFamily: "var(--font-family-body)",
        }}
      >
        {children}
      </body>
    </html>
  );
}
