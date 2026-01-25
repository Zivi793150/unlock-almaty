import Link from "next/link";
import Image from "next/image";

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
        eyebrow="Что можно заказать"
        title="Магазин: подбор и заказ без оплаты на сайте"
        description="Подберём совместимые позиции и оформим заказ через WhatsApp/звонок."
      >
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-3 lg:grid-cols-2">
            {[
              {
                t: "Замки и личинки",
                d: "Подбор под дверь/тип замка, замена и установка.",
                m: "поможем выбрать",
              },
              {
                t: "Ключи и заготовки",
                d: "Дубликаты/восстановление — уточним по модели.",
                m: "по фото",
              },
              {
                t: "Автоаксессуары",
                d: "Клеммы, кабели, мелочёвка — чтобы решить проблему быстро.",
                m: "в наличии",
              },
              {
                t: "Сигнализации/доп. оборудование",
                d: "Подбор и установка — под вашу задачу и бюджет.",
                m: "под ключ",
              },
            ].map((x) => (
              <div
                key={x.t}
                className="group rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-zinc-950 shadow-sm">
                    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                      <path
                        d="M4 12h16"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                      <path
                        d="M12 4v16"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                  <div className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-semibold text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/40 dark:text-zinc-200">
                    {x.m}
                  </div>
                </div>
                <div className="mt-4 text-base font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                  {x.t}
                </div>
                <div className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                  {x.d}
                </div>
              </div>
            ))}
          </div>

          <div className="group relative overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950 lg:col-span-2">
            <div className="absolute inset-0">
              <Image
                src="/instrymenti.jpg"
                alt="Товары и инструменты"
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-zinc-950/75 via-zinc-950/25 to-transparent" />
            </div>
            <div className="relative p-6">
              <div className="text-xs font-semibold uppercase tracking-widest text-amber-200">
                Быстро
              </div>
              <div className="mt-2 text-2xl font-semibold tracking-tight text-white">
                Подбор по фото
              </div>
              <div className="mt-3 text-sm leading-6 text-zinc-200">
                Пришлите фото/модель — подскажем совместимость и варианты.
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section
        eyebrow="Подбор"
        title="Как подобрать по фото"
        description="Чем точнее вводные — тем быстрее мы подскажем совместимость и цену."
      >
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 lg:col-span-3">
            <div className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
              Что прислать в WhatsApp
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {[
                {
                  t: "Фото",
                  d: "Замка/личинки/ключа/детали или места установки.",
                  m: "главное",
                },
                {
                  t: "Марка/модель",
                  d: "Если это авто-аксессуар/сигнализация — укажи авто.",
                  m: "для авто",
                },
                {
                  t: "Размер/тип",
                  d: "Если знаешь — напиши. Если нет, мы уточним по фото.",
                  m: "по возможности",
                },
                {
                  t: "Что нужно",
                  d: "Подбор/замена/установка — чтобы сразу предложить вариант.",
                  m: "цель",
                },
              ].map((x) => (
                <div
                  key={x.t}
                  className="group rounded-3xl border border-zinc-200 bg-zinc-50 p-5 transition-all hover:-translate-y-0.5 hover:bg-white hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/40 dark:hover:bg-zinc-950"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-zinc-950 shadow-sm">
                      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                        <path
                          d="M8 10h8M8 14h5"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                        <path
                          d="M21 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z"
                          stroke="currentColor"
                          strokeWidth="2"
                        />
                      </svg>
                    </div>
                    <div className="rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-semibold text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200">
                      {x.m}
                    </div>
                  </div>
                  <div className="mt-4 text-base font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                    {x.t}
                  </div>
                  <div className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                    {x.d}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 lg:col-span-2">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-100/70 via-white/0 to-orange-100/60 dark:from-amber-500/10 dark:via-white/0 dark:to-orange-500/10" />
            <div className="relative">
              <div className="text-xs font-semibold uppercase tracking-widest text-zinc-600 dark:text-zinc-300">
                Пример сообщения
              </div>
              <div className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                «Нужно подобрать личинку — вот фото»
              </div>
              <div className="mt-3 space-y-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                <div className="rounded-2xl border border-zinc-200 bg-white/60 p-4 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/40">
                  Личинка/замок: фото
                  <br />
                  Дверь: квартира/офис
                  <br />
                  Нужно: подобрать + заменить
                </div>
                <div className="rounded-2xl border border-zinc-200 bg-white/60 p-4 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/40">
                  Авто: Toyota Camry 2012
                  <br />
                  Нужно: клеммы/провода
                  <br />
                  Локация: {siteConfig.city}
                </div>
              </div>
              <div className="mt-6 grid gap-3">
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center justify-center rounded-xl bg-zinc-950 px-5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                >
                  Написать в WhatsApp
                </a>
              </div>
              <div className="mt-4 text-xs text-zinc-500 dark:text-zinc-400">
                Ответим с вариантами и сроками. Без лишних форм.
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section
        eyebrow="Витрина"
        title="Часто заказывают"
        description="Популярные позиции — чтобы быстро сориентироваться."
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              t: "Личинки и комплектующие",
              d: "Подбор под тип замка и дверь.",
              m: "топ",
            },
            {
              t: "Заготовки ключей",
              d: "Подберём по модели/фото.",
              m: "по фото",
            },
            {
              t: "Клеммы и провода",
              d: "Чтобы быстро решить вопрос с питанием.",
              m: "быстро",
            },
            {
              t: "Сигнализации",
              d: "Подбор + установка под задачу.",
              m: "под ключ",
            },
          ].map((x) => (
            <div
              key={x.t}
              className="group rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-zinc-950 shadow-sm">
                  <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                    <path
                      d="M4 12h16"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M12 4v16"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <div className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-semibold text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/40 dark:text-zinc-200">
                  {x.m}
                </div>
              </div>
              <div className="mt-4 text-base font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                {x.t}
              </div>
              <div className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                {x.d}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Прозрачно"
        title="Как заказать"
        description="Простой процесс — без регистрации и оплаты на сайте."
      >
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              t: "Запрос",
              d: "Пишите в WhatsApp: что нужно и для чего.",
            },
            {
              t: "Подбор",
              d: "Уточним модель/размер/совместимость, предложим варианты.",
            },
            {
              t: "Согласование",
              d: "Прайс/наличие/сроки — согласуем до заказа.",
            },
            {
              t: "Выдача",
              d: "Самовывоз/доставка — как удобно, договоримся.",
            },
          ].map((s, idx) => (
            <li
              key={s.t}
              className="group rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-zinc-950 shadow-sm">
                  <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                    <path
                      d="M12 5v14M5 12h14"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <div className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-semibold text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/40 dark:text-zinc-200">
                  Шаг {idx + 1}
                </div>
              </div>
              <div className="mt-4 text-base font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                {s.t}
              </div>
              <div className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                {s.d}
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        eyebrow="FAQ"
        title="Частые вопросы"
        description="Коротко — чтобы заранее понимать, как всё устроено."
      >
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="grid gap-3 lg:col-span-3">
            {[
              {
                q: "Почему нет оплаты на сайте?",
                a: "Сайт — витрина. Мы подбираем позиции под задачу и подтверждаем наличие/сроки в WhatsApp, чтобы не было ошибок и отмен.",
              },
              {
                q: "Как быстрее подобрать нужную деталь?",
                a: "Напиши марку/модель/год и приложи фото детали/замка/ключа (если есть).",
              },
              {
                q: "Есть доставка?",
                a: "Да — варианты и стоимость доставки уточним при заказе (зависит от города/района и габаритов).",
              },
              {
                q: "Можно ли заказать установку?",
                a: "Да. Если нужна установка/замена — сразу напиши об этом, подскажем по времени и цене.",
              },
            ].map((x) => (
              <details
                key={x.q}
                className="group rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm open:shadow-md dark:border-zinc-800 dark:bg-zinc-950"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-3">
                  <div className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">{x.q}</div>
                  <span className="mt-0.5 inline-flex h-8 w-8 flex-none items-center justify-center rounded-2xl bg-zinc-50 text-zinc-700 transition-transform duration-200 ease-out group-open:scale-95 dark:bg-zinc-900/40 dark:text-zinc-200">
                    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                      <path
                        d="M5 12h14"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                      <path
                        d="M12 5v14"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        className="origin-center transition-all duration-200 ease-out group-open:scale-y-0 group-open:opacity-0"
                      />
                    </svg>
                  </span>
                </summary>
                <div className="grid grid-rows-[0fr] opacity-0 transition-all duration-200 ease-out group-open:grid-rows-[1fr] group-open:opacity-100">
                  <div className="overflow-hidden">
                    <div className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{x.a}</div>
                  </div>
                </div>
              </details>
            ))}
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 lg:col-span-2">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-100/70 via-white/0 to-orange-100/60 dark:from-amber-500/10 dark:via-white/0 dark:to-orange-500/10" />
            <div className="relative">
              <div className="text-xs font-semibold uppercase tracking-widest text-zinc-600 dark:text-zinc-300">
                Быстрый запрос
              </div>
              <div className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                Пришлите фото/модель — подберём и скажем цену
              </div>
              <div className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                Мы ответим с вариантами и сроками. Без лишних форм.
              </div>
              <div className="mt-6 grid gap-3">
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center justify-center rounded-xl bg-zinc-950 px-5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                >
                  Написать в WhatsApp
                </a>
                <a
                  href={`tel:${siteConfig.phoneE164}`}
                  className="inline-flex h-11 items-center justify-center rounded-xl border border-zinc-200 bg-white/60 px-5 text-sm font-semibold text-zinc-950 backdrop-blur transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950/40 dark:text-zinc-50 dark:hover:bg-zinc-900"
                >
                  Позвонить
                </a>
              </div>
              <div className="mt-4 text-xs text-zinc-500 dark:text-zinc-400">
                Работаем {siteConfig.hours}. Город: {siteConfig.city}.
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
