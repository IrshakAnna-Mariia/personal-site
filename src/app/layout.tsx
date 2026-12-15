import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { profile } from "@/data/profile";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const description =
  "Full-Stack Engineer with 5+ years of experience building production healthcare products with TypeScript, React and Node.js.";

export const metadata: Metadata = {
  title: `${profile.name} — ${profile.title}`,
  description,
  authors: [{ name: profile.name }],
  keywords: [
    "Full-Stack Engineer",
    "TypeScript",
    "React",
    "Node.js",
    "Next.js",
    "Express.js",
    "MongoDB",
    profile.name,
  ],
  openGraph: {
    title: `${profile.name} — ${profile.title}`,
    description,
    type: "profile",
  },
  twitter: {
    card: "summary",
    title: `${profile.name} — ${profile.title}`,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#fbfbfa",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
