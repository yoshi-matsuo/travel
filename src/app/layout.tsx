import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Global Biz-Tour English",
  description: "世界旅行をテーマにした英語学習双六ゲーム",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className="text-white antialiased">{children}</body>
    </html>
  );
}
