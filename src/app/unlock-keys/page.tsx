import Link from "next/link";
import Image from "next/image";

import { Section } from "@/components/Section";
import { PageHero } from "@/components/sections/PageHero";
import { siteConfig } from "@/lib/site";

export default function UnlockKeysPage() {
  return (
    <main>
      <PageHero
        eyebrow="Экстренный выезд"
        title={<>Аварийное вскрытие и восстановление ключей</>}
        description={
          <>
            Выезд от 15 минут (по возможности). Круглосуточно. Без отгибания и повреждений.
            Поможем с замками/ключами и подскажем лучший вариант по ситуации.
          </>
        }
        imageSrc="/vzlom.jpg"
        imageAlt="Аварийное вскрытие"
        actions={
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={`tel:${siteConfig.phoneE164}`}
              className="inline-flex h-11 items-center justify-center rounded-xl bg-white px-5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
            >
              Вызвать мастера
            </a>
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center justify-center rounded-xl border border-white/20 bg-white/5 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              WhatsApp
            </a>
          </div>
        }
        footerText={
          <>
            {siteConfig.city}. Работаем {siteConfig.hours}.
          </>
        }
      />

      <Section
        eyebrow="Основное"
        title="Что можем сделать"
        description="Соберём конкретный список под бизнес — пока основные направления."
      >
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-3 lg:grid-cols-2">
            {[
              "Вскрытие авто / дома / офиса",
              "Вскрытие замков без повреждений",
              "Восстановление ключей",
              "Изготовление дубликатов",
              "Замена/ремонт личинки",
              "Помощь при утере ключей",
            ].map((t) => (
              <div
                key={t}
                className="rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
              >
                {t}
              </div>
            ))}
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950 lg:col-span-2">
            <div className="absolute inset-0">
              <Image
                src="/dvernoy-zamok.jpg"
                alt="Замок и ключи"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-zinc-950/75 via-zinc-950/25 to-transparent" />
            </div>
            <div className="relative p-6">
              <div className="text-xs font-semibold uppercase tracking-widest text-amber-200">
                Аккуратно
              </div>
              <div className="mt-2 text-2xl font-semibold tracking-tight text-white">
                Без повреждений
              </div>
              <div className="mt-3 text-sm leading-6 text-zinc-200">
                Сначала оценка — затем действие. Подбираем решение по ситуации.
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section
        eyebrow="Без лишнего"
        title="3 шага до решения"
        description="Меньше стресса — больше ясности."
      >
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            {
              t: "Опиши проблему",
              d: "Где застрял ключ/замок и что случилось",
            },
            { t: "Скажем цену", d: "Озвучим стоимость до выезда" },
            { t: "Решим на месте", d: "Делаем аккуратно и проверяем" },
          ].map((s) => (
            <div
              key={s.t}
              className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950"
            >
              <div className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                {s.t}
              </div>
              <div className="mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                {s.d}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Назад" title="Вернуться на главную">
        <Link
          href="/"
          className="inline-flex h-11 items-center justify-center rounded-xl border border-zinc-200 px-5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-50 dark:hover:bg-zinc-900"
        >
          На главную
        </Link>
      </Section>
    </main>
  );
}
