import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "匿名情绪缓冲带",
  description: "一个安全的情绪倾诉平台",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}