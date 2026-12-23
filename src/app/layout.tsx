import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Smart Immigrant — Extraordinary Ability Immigration Strategy",
  description:
    "We help extraordinary talent build stronger immigration profiles, unlock global mobility, permanent residency opportunities, and long-term EB-1A visa pathways worldwide.",
  icons: {
    icon: [
      { url: "/favicon.ico?v=2", sizes: "16x16 32x32" },
      { url: "/favicon-16x16.png?v=2", type: "image/png", sizes: "16x16" },
      { url: "/favicon-32x32.png?v=2", type: "image/png", sizes: "32x32" },
      { url: "/icon.png?v=2", type: "image/png", sizes: "256x256" },
    ],
    shortcut: "/favicon.ico?v=2",
    apple: [{ url: "/apple-touch-icon.png?v=2", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "Smart Immigrant — Extraordinary Ability Immigration Strategy",
    description:
      "EB-1A · O-1A · EB-2 NIW immigration strategy trusted by 10,000+ professionals across 40+ countries since 2021.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased selection:bg-[#e31c5f]/20 selection:text-[#0f0f11]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-5 focus:py-2.5 focus:text-sm focus:font-bold focus:text-[#0f0f11] focus:shadow-lg"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
