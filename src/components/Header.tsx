"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

import { siteConfig } from "@/lib/site";

const nav = [
  { href: "/autoelektrika", label: "Автоэлектрика" },
  { href: "/unlock-keys", label: "Вскрытие и ключи" },
  { href: "/articles", label: "Статьи" },
  { href: "/evakuator", label: "Эвакуатор" },
  { href: "/shop", label: "Магазин" },
] as const;

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/60 bg-white/70 backdrop-blur dark:border-zinc-800/60 dark:bg-zinc-950/60">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 rounded-lg px-2 py-1 transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-900"
            onClick={() => setMobileOpen(false)}
          >
            <span className="relative inline-flex h-9 w-9 overflow-hidden rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
              <Image
                src="/лого.jpg"
                alt={siteConfig.name}
                fill
                sizes="36px"
                className="object-cover"
                priority
              />
            </span>
            <div className="leading-tight">
              <div className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                {siteConfig.name}
              </div>
              <div className="text-xs text-zinc-600 dark:text-zinc-400">
                {siteConfig.city} · {siteConfig.hours}
              </div>
            </div>
          </Link>
        </div>

        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-zinc-50"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Открыть меню"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-950 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900 lg:hidden"
          >
            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
          <a
            href={`tel:${siteConfig.phoneE164}`}
            className="inline-flex min-h-10 flex-col items-center justify-center rounded-lg bg-zinc-950 px-4 py-2 text-sm font-semibold leading-tight text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            <span>Позвонить</span>
            <span className="text-[11px] font-semibold tabular-nums tracking-tight text-zinc-200 dark:text-zinc-700">
              {siteConfig.phoneDisplay}
            </span>
          </a>
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden h-10 items-center justify-center rounded-lg border border-zinc-200 px-4 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-50 dark:hover:bg-zinc-900 sm:inline-flex"
          >
            WhatsApp
          </a>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-zinc-200/60 bg-white/90 backdrop-blur dark:border-zinc-800/60 dark:bg-zinc-950/80 lg:hidden">
          <div className="mx-auto max-w-6xl px-4 py-3">
            <div className="grid grid-cols-1 gap-1">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-zinc-50"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
