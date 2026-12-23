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
  title: "Canter — The interface kit for data-heavy apps",
  description: "Tables, boards, records and AI suggestions that work together, so people can see what matters and act on it.",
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
