import Link from "next/link";
import Image from "next/image";

import { Section } from "@/components/Section";
import { PageHero } from "@/components/sections/PageHero";
import { siteConfig } from "@/lib/site";

export default function EvakuatorPage() {
  return (
    <main>
      <PageHero
        eyebrow="Быстрый выезд"
        title={
          <>
            Эвакуатор в {siteConfig.city}
          </>
        }
        description={
          <>Аккуратно погрузим и доставим авто. Оперативная подача и понятная стоимость.</>
        }
        imageSrc="/evakyator.jpg"
        imageAlt="Эвакуатор"
        actions={
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={`tel:${siteConfig.phoneE164}`}
              className="inline-flex h-11 items-center justify-center rounded-xl bg-white px-5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
            >
              Заказать эвакуатор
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
      />

      <Section
        eyebrow="Уточним"
        title="Что спросим при заказе"
        description="Чтобы приехать с правильной техникой и без сюрпризов по цене."
      >
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-3 lg:grid-cols-2">
            {[
              "Марка/модель авто",
              "Место и направление доставки",
              "Авто на ходу или нет",
              "Коробка/привод (если важно)",
              "Наличие ключей",
              "Пожелания по времени",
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
                src="/instrymenti.jpg"
                alt="Инструменты"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-zinc-950/75 via-zinc-950/25 to-transparent" />
            </div>
            <div className="relative p-6">
              <div className="text-xs font-semibold uppercase tracking-widest text-amber-200">
                Быстро
              </div>
              <div className="mt-2 text-2xl font-semibold tracking-tight text-white">
                Без лишних вопросов
              </div>
              <div className="mt-3 text-sm leading-6 text-zinc-200">
                Пара уточнений — и выезжаем. Скажем стоимость до подачи.
              </div>
            </div>
          </div>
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
