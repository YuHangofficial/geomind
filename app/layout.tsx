import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GeoMind",
  description: "Global technology and geopolitical intelligence dashboard"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
