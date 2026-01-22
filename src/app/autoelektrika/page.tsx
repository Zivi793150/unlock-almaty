import Link from "next/link";
import Image from "next/image";

import { Section } from "@/components/Section";
import { PageHero } from "@/components/sections/PageHero";
import { siteConfig } from "@/lib/site";

export default function AutoElektrikaPage() {
  return (
    <main>
      <PageHero
        eyebrow="Выезд по городу"
        title={
          <>
            Автоэлектрика в {siteConfig.city}
          </>
        }
        description={
          <>
            Диагностика, запуск авто, поиск неисправностей, мелкий ремонт на месте. Быстро приедем
            и расскажем, что именно сломалось и сколько стоит.
          </>
        }
        imageSrc="/диагностика.jpg"
        imageAlt="Диагностика авто"
        actions={
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={`tel:${siteConfig.phoneE164}`}
              className="inline-flex h-11 items-center justify-center rounded-xl bg-white px-5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
            >
              Позвонить мастеру
            </a>
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center justify-center rounded-xl border border-white/20 bg-white/5 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Написать в WhatsApp
            </a>
          </div>
        }
        footerText={
          <>
            Работаем {siteConfig.hours}. Выезд от 15 минут (по возможности).
          </>
        }
      />

      <Section
        eyebrow="Что делаем"
        title="Услуги автоэлектрика"
        description="Соберём список под твой прайс — пока поставил базовые пункты как заглушки."
      >
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-3 lg:grid-cols-2">
            {[
              "Диагностика электрооборудования",
              "Запуск авто при разряде АКБ",
              "Поиск утечки тока",
              "Замена/ремонт проводки",
              "Подбор и установка оборудования",
              "Выездная помощь на дороге",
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
                src="/аккумулятор.jpg"
                alt="Аккумулятор и запуск авто"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-zinc-950/75 via-zinc-950/25 to-transparent" />
            </div>
            <div className="relative p-6">
              <div className="text-xs font-semibold uppercase tracking-widest text-amber-200">
                Частый кейс
              </div>
              <div className="mt-2 text-2xl font-semibold tracking-tight text-white">
                Сел аккумулятор?
              </div>
              <div className="mt-3 text-sm leading-6 text-zinc-200">
                Приедем, проверим питание и поможем запустить авто.
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section
        eyebrow="Прозрачно"
        title="Как проходит работа"
        description="Чтобы клиент понимал процесс — и доверял."
      >
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { t: "Связь", d: "Звонок или WhatsApp — уточняем проблему" },
            { t: "Выезд", d: "Приезжаем и делаем первичную диагностику" },
            { t: "Смета", d: "Озвучиваем варианты и стоимость" },
            { t: "Решение", d: "Выполняем работу и проверяем результат" },
          ].map((s) => (
            <li
              key={s.t}
              className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950"
            >
              <div className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                {s.t}
              </div>
              <div className="mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                {s.d}
              </div>
            </li>
          ))}
        </ol>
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
