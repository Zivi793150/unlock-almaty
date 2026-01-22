import Link from "next/link";
import Image from "next/image";

import { Section } from "@/components/Section";
import { siteConfig } from "@/lib/site";
import { HomeHero } from "@/components/sections/HomeHero";
import { AdvantagesRow } from "@/components/sections/AdvantagesRow";
import { PrimaryCTA } from "@/components/sections/PrimaryCTA";

export default function Home() {
  return (
    <main>
      <HomeHero
        city={siteConfig.city}
        phoneE164={siteConfig.phoneE164}
        phoneDisplay={siteConfig.phoneDisplay}
        whatsappUrl={siteConfig.whatsappUrl}
      />

      <AdvantagesRow
        title="Аккуратно, прозрачно, с гарантией"
        items={["Без повреждений", "Понятная цена", "Гарантия на работу"]}
      />

      <Section
        eyebrow="Главная"
        title="Направления"
        description="По сообщению заказчика: автоэлектрика, аварийное вскрытие и восстановление ключей, статьи, эвакуатор, онлайн‑магазин."
      >
        <div className="grid gap-3 lg:grid-cols-2">
          <div className="rounded-3xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950 sm:p-6">
            <div className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
              Выбери направление
            </div>
            <div className="mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
              Мы не перегружаем форму. Нажми нужный раздел — и сразу увидишь информацию и быстрые контакты.
            </div>

            <div className="mt-5 grid gap-2">
              {[
                {
                  href: "/autoelektrika",
                  title: "Автоэлектрика",
                  desc: "Диагностика, запуск авто, поиск неисправностей и помощь на дороге.",
                },
                {
                  href: "/unlock-keys",
                  title: "Аварийное вскрытие и ключи",
                  desc: "Вскрытие без повреждений, восстановление и дубликаты ключей.",
                },
                {
                  href: "/evakuator",
                  title: "Эвакуатор",
                  desc: "Быстрая подача, аккуратная погрузка, доставка по городу.",
                },
                {
                  href: "/articles",
                  title: "Статьи",
                  desc: "Советы и инструкции: ключи, замки, автоэлектрика, безопасность.",
                },
                {
                  href: "/shop",
                  title: "Онлайн‑магазин",
                  desc: "Каталог и заявка на заказ/подбор (без онлайн‑оплаты).",
                },
              ].map((i) => (
                <Link
                  key={i.href}
                  href={i.href}
                  className="group rounded-2xl border border-zinc-200 bg-zinc-50 p-4 transition-all hover:-translate-y-0.5 hover:bg-white hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/40 dark:hover:bg-zinc-950"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <div className="text-base font-semibold text-zinc-950 dark:text-zinc-50">
                        {i.title}
                      </div>
                      <div className="mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                        {i.desc}
                      </div>
                    </div>
                    <div className="mt-1 inline-flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-zinc-950 transition-transform group-hover:translate-x-0.5">
                      <span className="text-sm font-semibold">→</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-950 p-6 text-white dark:border-zinc-800">
            <div className="absolute inset-0">
              <Image
                src="/services.jpg"
                alt="Сервис и инструменты"
                fill
                className="object-cover opacity-70"
              />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(245,158,11,0.35),transparent_45%),radial-gradient(circle_at_80%_70%,rgba(249,115,22,0.25),transparent_40%)]" />
              <div className="absolute inset-0 bg-gradient-to-tr from-zinc-950/70 via-zinc-950/35 to-transparent" />
            </div>
            <div className="relative">
              <div className="text-xs font-semibold uppercase tracking-widest text-amber-200">
                Быстрый доступ
              </div>
              <div className="mt-2 text-2xl font-semibold tracking-tight">
                Основные направления на одной странице
              </div>
              <p className="mt-3 text-sm leading-6 text-zinc-200">
                Клиенту не нужно разбираться — выбирает нужный раздел и сразу видит, что делаем и как связаться.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section
        eyebrow="Почему мы"
        title="Сервис, который снижает стресс"
        description="Клиенту важно: скорость, аккуратность и прозрачность."
      >
        <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-gradient-to-br from-zinc-950 to-zinc-900 text-white shadow-sm dark:border-zinc-800">
          <div className="grid lg:grid-cols-5">
            <div className="relative min-h-[260px] lg:col-span-2 lg:min-h-[460px]">
              <Image
                src="/trust.jpg"
                alt="Доверие и аккуратная работа"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-zinc-950/80 via-zinc-950/35 to-transparent" />
            </div>

            <div className="p-6 sm:p-10 lg:col-span-3">
              <div className="text-xs font-semibold uppercase tracking-widest text-amber-200">
                Почему мы
              </div>
              <div className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
                Спокойно и понятно: сначала объясняем, потом делаем
              </div>
              <p className="mt-4 text-base leading-7 text-zinc-200">
                Быстро отвечаем, аккуратно работаем и заранее озвучиваем стоимость.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {[
                  {
                    t: "Быстрый выезд",
                    d: "Связались — уточнили детали — выехали.",
                    m: "15–30 мин",
                  },
                  {
                    t: "Без повреждений",
                    d: "Аккуратная работа и проверка результата.",
                    m: "бережно",
                  },
                  {
                    t: "Прозрачная цена",
                    d: "Озвучиваем стоимость до выезда.",
                    m: "без сюрпризов",
                  },
                ].map((x) => (
                  <div
                    key={x.t}
                    className="group rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm transition-colors hover:bg-white/10"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-zinc-950">
                        <span className="text-sm font-semibold">✓</span>
                      </div>
                      <div className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-zinc-100">
                        {x.m}
                      </div>
                    </div>
                    <div className="mt-4 text-base font-semibold text-white">{x.t}</div>
                    <div className="mt-2 text-sm leading-6 text-zinc-200">{x.d}</div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap justify-center gap-2 sm:mx-auto sm:max-w-2xl">
                {["24/7", "Алматы", "От 15 минут", "WhatsApp/звонок"].map((t) => (
                  <div
                    key={t}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-zinc-100 shadow-sm backdrop-blur-sm"
                  >
                    <span className="inline-flex h-2 w-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-500" />
                    {t}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section
        eyebrow="Процесс"
        title="Как это работает"
        description="Простой сценарий: связь → выезд → решение."
      >
        <ol className="relative grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="pointer-events-none absolute left-6 right-6 top-7 hidden h-px bg-gradient-to-r from-transparent via-amber-300/70 to-transparent lg:block dark:via-amber-500/40" />
          <div className="pointer-events-none absolute bottom-6 left-4 top-6 w-px bg-gradient-to-b from-transparent via-amber-300/40 to-transparent lg:hidden dark:via-amber-500/30" />

          {[
            {
              n: "01",
              t: "Связь",
              d: "Звонок или WhatsApp — коротко опиши ситуацию и локацию.",
              m: "1 мин",
              icon: (
                <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                  <path
                    d="M7 11l3 3L17 7"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"
                    stroke="currentColor"
                    strokeWidth="2"
                    opacity="0.35"
                  />
                </svg>
              ),
            },
            {
              n: "02",
              t: "Уточнение",
              d: "Пара вопросов, чтобы понять задачу и сразу назвать стоимость.",
              m: "до выезда",
              icon: (
                <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                  <path
                    d="M12 18h.01"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9.09 9a3 3 0 115.82 1c0 2-3 2-3 4"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"
                    stroke="currentColor"
                    strokeWidth="2"
                    opacity="0.35"
                  />
                </svg>
              ),
            },
            {
              n: "03",
              t: "Выезд",
              d: "Приезжаем, работаем аккуратно и держим в курсе по ходу дела.",
              m: "15–30 мин",
              icon: (
                <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                  <path
                    d="M3 12h13"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M13 5l7 7-7 7"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ),
            },
            {
              n: "04",
              t: "Готово",
              d: "Проверяем результат, даём рекомендации и сдаём работу.",
              m: "проверка",
              icon: (
                <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                  <path
                    d="M20 7L10 17l-5-5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ),
            },
          ].map((s) => (
            <li
              key={s.n}
              className="group relative overflow-hidden rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950"
            >
              <div className="pointer-events-none absolute left-4 top-7 h-3 w-3 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 lg:hidden" />

              <div className="absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(245,158,11,0.18),transparent_45%),radial-gradient(circle_at_80%_70%,rgba(249,115,22,0.14),transparent_40%)]" />
              </div>

              <div className="relative">
                <div className="flex items-start justify-between gap-3">
                  <div className="inline-flex items-center gap-3">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-zinc-950 shadow-sm">
                      <span className="text-sm font-bold tracking-tight">{s.n}</span>
                    </div>
                    <div className="hidden h-10 w-10 items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-50 text-zinc-900 shadow-sm sm:inline-flex dark:border-zinc-800 dark:bg-zinc-900/40 dark:text-zinc-50">
                      {s.icon}
                    </div>
                  </div>
                  <div className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-semibold text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/40 dark:text-zinc-300">
                    {s.m}
                  </div>
                </div>

                <div className="mt-4 text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                  {s.t}
                </div>
                <div className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                  {s.d}
                </div>

                <div className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-amber-700 dark:text-amber-300">
                  <span className="inline-flex h-2 w-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-500" />
                  Следующий шаг — без лишних ожиданий
                </div>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <PrimaryCTA
        city={siteConfig.city}
        hours={siteConfig.hours}
        phoneE164={siteConfig.phoneE164}
        whatsappUrl={siteConfig.whatsappUrl}
      />

      <Section eyebrow="Навигация" title="Быстрые ссылки">
        <div className="flex flex-wrap gap-2">
          {[
            { href: "/autoelektrika", label: "Автоэлектрика" },
            { href: "/unlock-keys", label: "Вскрытие и ключи" },
            { href: "/evakuator", label: "Эвакуатор" },
            { href: "/articles", label: "Статьи" },
            { href: "/shop", label: "Магазин" },
          ].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="inline-flex h-10 items-center justify-center rounded-full border border-zinc-200 bg-white px-4 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900"
            >
              {l.label}
            </Link>
          ))}
        </div>
      </Section>
    </main>
  );
}
