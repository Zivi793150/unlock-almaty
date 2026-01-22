import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Unlock Almaty — автоэлектрика, вскрытие, ключи, эвакуатор",
  description:
    "Выезд от 15 минут (по возможности). Круглосуточно. Автоэлектрика, аварийное вскрытие и восстановление ключей, эвакуатор.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Header />
        <div className="min-h-[calc(100svh-1px)] bg-white text-zinc-950 dark:bg-zinc-950 dark:text-zinc-50">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
