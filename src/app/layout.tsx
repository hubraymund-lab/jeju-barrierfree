// Created: 2026-04-06
import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "제주 무장애 관광 플랫폼",
  description: "제주 무장애 관광 자료 아카이브 및 의견 나눔 공간",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-gray-50 text-gray-900">
        <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
          <nav className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
            <Link href="/" className="font-bold text-lg text-teal-700">
              ♿ 제주 무장애 관광
            </Link>
            <div className="flex gap-6 text-sm font-medium text-gray-600">
              <Link href="/resources" className="hover:text-teal-700 transition-colors">자료</Link>
              <Link href="/resources/new" className="hover:text-teal-700 transition-colors">자료 등록</Link>
              <Link href="/discuss" className="hover:text-teal-700 transition-colors">토론</Link>
              <Link href="/reports" className="hover:text-teal-700 transition-colors">보고서</Link>
            </div>
          </nav>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="bg-white border-t border-gray-200 py-6 text-center text-xs text-gray-400">
          © 2026 제주 무장애 관광 플랫폼 — 모두를 위한 여행
        </footer>
      </body>
    </html>
  );
}
