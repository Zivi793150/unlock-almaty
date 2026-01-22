import Link from "next/link";

import { Section } from "@/components/Section";
import { PageHero } from "@/components/sections/PageHero";
import { siteConfig } from "@/lib/site";

export default function ShopPage() {
  return (
    <main>
      <PageHero
        eyebrow="Онлайн"
        title={<>Магазин</>}
        description={
          <>Онлайн‑каталог (без оплаты на сайте): подберём и оформим заказ через WhatsApp/звонок.</>
        }
        imageSrc="/instrymenti.jpg"
        imageAlt="Инструменты"
        actions={
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center justify-center rounded-xl bg-white px-5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
            >
              Написать в WhatsApp
            </a>
            <Link
              href="/"
              className="inline-flex h-11 items-center justify-center rounded-xl border border-white/20 bg-white/5 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              На главную
            </Link>
          </div>
        }
      />

      <Section
        eyebrow="Дальше"
        title="Как можем реализовать"
        description="Если нужен максимум простоты — делаем статический каталог и заявки через WhatsApp/звонок."
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            "Категории и карточки товаров",
            "Поиск/фильтр (без бэкенда)",
            "Заявка в WhatsApp",
            "Прайс и наличие (вручную)",
            "Галерея/фото",
            "Страница доставки/оплаты (текст)",
          ].map((t) => (
            <div
              key={t}
              className="rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
            >
              {t}
            </div>
          ))}
        </div>

        <div className="mt-8">
          <Link
            href="/"
            className="inline-flex h-11 items-center justify-center rounded-xl bg-zinc-950 px-5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            На главную
          </Link>
        </div>
      </Section>
    </main>
  );
}
