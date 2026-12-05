import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Cormorant_Infant,
  Ms_Madi,
  Geist_Mono,
} from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Nav } from "@/components/Nav";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { CustomCursor } from "@/components/CustomCursor";
import { BackToTop } from "@/components/BackToTop";
import { AntiCopyGuard } from "@/components/AntiCopyGuard";
import { CanvasPreloader } from "@/components/CanvasPreloader";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const cormorant = Cormorant_Infant({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["600"],
  style: ["normal", "italic"],
});

const msMadi = Ms_Madi({
  variable: "--font-signature",
  subsets: ["latin"],
  weight: ["400"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SHIHAB | UX/UI Designer",
  description:
    "UX/UI Designer based in Bangladesh crafting clear, intentional, and human-centered websites, mobile apps, and design systems.",
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "none",
      "max-snippet": -1,
    },
  },
  other: {
    robots:
      "max-snippet:-1, max-image-preview:none, max-video-preview:-1, noai, noimageai",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${bricolage.variable} ${cormorant.variable} ${msMadi.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#050505] text-white font-sans selection:bg-[#d82a21] selection:text-white">
        <Providers>
          <AntiCopyGuard />
          <CanvasPreloader />
          <ScrollProgressBar />
          <CustomCursor />
          <Nav />
          {children}
          <BackToTop />
        </Providers>
      </body>
    </html>
  );
}
