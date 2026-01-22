import Link from "next/link";

import { siteConfig } from "@/lib/site";

const nav = [
  { href: "/autoelektrika", label: "Автоэлектрика" },
  { href: "/unlock-keys", label: "Вскрытие и ключи" },
  { href: "/articles", label: "Статьи" },
  { href: "/evakuator", label: "Эвакуатор" },
  { href: "/shop", label: "Магазин" },
] as const;

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/60 bg-white/70 backdrop-blur dark:border-zinc-800/60 dark:bg-zinc-950/60">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 rounded-lg px-2 py-1 transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-900"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 text-sm font-semibold text-zinc-950">
              UA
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
          <a
            href={`tel:${siteConfig.phoneE164}`}
            className="inline-flex h-10 items-center justify-center rounded-lg bg-zinc-950 px-4 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            Позвонить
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

      <div className="border-t border-zinc-200/60 bg-white/70 dark:border-zinc-800/60 dark:bg-zinc-950/60 lg:hidden">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-1 px-4 py-2">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-zinc-50"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
