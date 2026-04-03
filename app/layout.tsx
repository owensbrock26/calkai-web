import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CalkAI — Smart Calorie & Macro Tracker",
  description:
    "Track calories, macros, and 48+ nutrients with AI-powered food recognition. Snap a photo, scan a barcode, or search — CalkAI does the rest.",
  keywords: [
    "calorie tracker",
    "macro tracker",
    "nutrition app",
    "AI food recognition",
    "barcode scanner",
    "calkai",
  ],
  openGraph: {
    title: "CalkAI — Smart Calorie & Macro Tracker",
    description:
      "Track calories, macros, and 48+ nutrients with AI-powered food recognition.",
    url: "https://calkai.app",
    siteName: "CalkAI",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CalkAI — Smart Calorie & Macro Tracker",
    description:
      "Track calories, macros, and 48+ nutrients with AI-powered food recognition.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
