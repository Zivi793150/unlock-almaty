import Link from "next/link";

import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-2">
          <div className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
            {siteConfig.name}
          </div>
          <div className="text-sm text-zinc-600 dark:text-zinc-400">
            {siteConfig.city} · Работаем {siteConfig.hours}
          </div>
        </div>

        <div className="space-y-2">
          <div className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
            Контакты
          </div>
          <div className="flex flex-col gap-1 text-sm text-zinc-600 dark:text-zinc-400">
            <a
              className="whitespace-nowrap font-semibold tabular-nums tracking-tight hover:text-zinc-950 dark:hover:text-zinc-50"
              href={`tel:${siteConfig.phoneE164}`}
            >
              {siteConfig.phoneDisplay}
            </a>
            <a
              className="hover:text-zinc-950 dark:hover:text-zinc-50"
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>
          </div>
        </div>

        <div className="space-y-2">
          <div className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
            Разделы
          </div>
          <div className="flex flex-col gap-1 text-sm text-zinc-600 dark:text-zinc-400">
            <Link className="hover:text-zinc-950 dark:hover:text-zinc-50" href="/autoelektrika">
              Автоэлектрика
            </Link>
            <Link className="hover:text-zinc-950 dark:hover:text-zinc-50" href="/unlock-keys">
              Вскрытие и ключи
            </Link>
            <Link className="hover:text-zinc-950 dark:hover:text-zinc-50" href="/evakuator">
              Эвакуатор
            </Link>
            <Link className="hover:text-zinc-950 dark:hover:text-zinc-50" href="/shop">
              Магазин
            </Link>
          </div>
        </div>

        <div className="space-y-2">
          <div className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
            Быстрые действия
          </div>
          <div className="flex flex-col gap-2">
            <a
              href={`tel:${siteConfig.phoneE164}`}
              className="inline-flex h-10 items-center justify-center rounded-lg bg-zinc-950 px-4 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              Вызвать мастера
            </a>
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 items-center justify-center rounded-lg border border-zinc-200 px-4 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-50 dark:hover:bg-zinc-900"
            >
              Написать в WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-zinc-200/70 py-6 dark:border-zinc-800/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <div>© {new Date().getFullYear()} {siteConfig.name}. Все права защищены.</div>
          <div className="text-zinc-500">Сайт без динамических данных (статическая сборка).</div>
        </div>
      </div>
    </footer>
  );
}
