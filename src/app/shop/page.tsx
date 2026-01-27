import Link from "next/link";
import Image from "next/image";

import { Section } from "@/components/Section";
import { PageHero } from "@/components/sections/PageHero";
import { siteConfig } from "@/lib/site";

export default function ShopPage() {
  const waWithText = (text: string) =>
    `${siteConfig.whatsappUrl}?text=${encodeURIComponent(text)}`;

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
        eyebrow="Каталог"
        title="Подбор по фото — без лишних форм"
        description="Ты присылаешь фото/модель — мы подбираем совместимые варианты, уточняем наличие и оформляем заказ в WhatsApp."
      >
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  t: "Замки и личинки",
                  d: "Подбор под дверь/тип замка, замена и установка.",
                  m: "поможем выбрать",
                  img: "/dvernoy-zamok.jpg",
                  chips: ["личинка (цилиндр)", "замок врезной", "замок накладной", "броненакладка", "установка/замена"],
                },
                {
                  t: "Ключи и заготовки",
                  d: "Дубликаты/восстановление — уточним по модели.",
                  m: "по фото",
                  img: "/vzlom.jpg",
                  chips: ["дубликат ключа", "заготовка", "ключ с чипом", "восстановление по личинке", "срочно сегодня"],
                },
                {
                  t: "Автоаксессуары",
                  d: "Клеммы, кабели, мелочёвка — чтобы решить проблему быстро.",
                  m: "в наличии",
                  img: "/аккумулятор.jpg",
                  chips: ["клеммы АКБ", "провода/кабели", "предохранители", "разъёмы", "пусковые провода"],
                },
                {
                  t: "Оборудование",
                  d: "Сигнализация, регистратор и другое — под задачу и бюджет.",
                  m: "под ключ",
                  img: "/instrymenti.jpg",
                  chips: ["сигнализация", "видеорегистратор", "камера заднего вида", "парктроники", "установка"],
                },
              ].map((x) => (
                <div
                  key={x.t}
                  className="group relative flex flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950"
                >
                  <div className="relative h-44">
                    <Image src={x.img} alt={x.t} fill className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-tr from-zinc-950/75 via-zinc-950/25 to-transparent" />
                    <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                      {x.m}
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="text-base font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                      {x.t}
                    </div>
                    <div className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                      {x.d}
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {x.chips.map((chip) => (
                        <a
                          key={chip}
                          href={waWithText(`Здравствуйте! Нужна помощь с подбором. Категория: ${x.t}. Запрос: ${chip}.`) }
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900/40 dark:text-zinc-200 dark:hover:bg-zinc-900"
                        >
                          {chip}
                        </a>
                      ))}
                    </div>

                    <div className="mt-auto pt-4">
                      <a
                        href={siteConfig.whatsappUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex h-10 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 px-4 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900/40 dark:text-zinc-50 dark:hover:bg-zinc-900"
                      >
                        Уточнить
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-3xl border border-zinc-200 bg-zinc-50 p-6 text-sm leading-6 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/40 dark:text-zinc-200">
              <div className="text-base font-semibold text-zinc-950 dark:text-zinc-50">
                Важно: мы подтверждаем совместимость
              </div>
              <div className="mt-2">
                Поэтому оплаты на сайте нет: сначала подбираем вариант под задачу, потом оформляем заказ.
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 lg:col-span-5">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-100/70 via-white/0 to-orange-100/60 dark:from-amber-500/10 dark:via-white/0 dark:to-orange-500/10" />
            <div className="relative">
              <div className="text-xs font-semibold uppercase tracking-widest text-zinc-600 dark:text-zinc-300">
                Заказ в 2 минуты
              </div>
              <div className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                Напиши нам — мы подберём и оформим
              </div>
              <ul className="mt-4 grid gap-3 text-sm leading-6 text-zinc-700 dark:text-zinc-200">
                {[
                  "Фото детали/замка/ключа",
                  "Марка/модель (если авто)",
                  "Что нужно: подобрать/заменить/установить",
                  `Локация: ${siteConfig.city} / район`,
                ].map((t) => (
                  <li
                    key={t}
                    className="flex items-start gap-3 rounded-2xl border border-zinc-200 bg-white/60 p-4 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/40"
                  >
                    <span className="mt-0.5 inline-flex h-6 w-6 flex-none items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-zinc-950 shadow-sm">
                      <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                        <path
                          d="M20 6 9 17l-5-5"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center justify-center rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-5 text-sm font-semibold text-zinc-950 transition-opacity hover:opacity-90"
                >
                  Открыть WhatsApp
                </a>
                <a
                  href={`tel:${siteConfig.phoneE164}`}
                  className="inline-flex min-h-11 flex-col items-center justify-center rounded-xl border border-zinc-200 bg-white/60 px-5 py-2 text-sm font-semibold leading-tight text-zinc-950 backdrop-blur transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950/40 dark:text-zinc-50 dark:hover:bg-zinc-900"
                >
                  <span>Позвонить</span>
                  <span className="text-[11px] font-semibold tabular-nums tracking-tight text-zinc-600 dark:text-zinc-300">
                    {siteConfig.phoneDisplay}
                  </span>
                </a>
              </div>
              <div className="mt-4 text-xs text-zinc-500 dark:text-zinc-400">
                Работаем {siteConfig.hours}. Город: {siteConfig.city}.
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
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950 lg:col-span-7">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-100/60 via-white/0 to-orange-100/50 dark:from-amber-500/10 dark:via-white/0 dark:to-orange-500/10" />
            <div className="relative p-6">
              <div className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">Что прислать</div>
              <ol className="mt-4 grid gap-3">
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
                ].map((x, idx) => (
                  <li
                    key={x.t}
                    className="flex items-start gap-3 rounded-2xl border border-zinc-200 bg-white/70 p-4 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/35"
                  >
                    <span className="mt-0.5 inline-flex h-8 w-8 flex-none items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-zinc-950 shadow-sm">
                      <span className="text-sm font-extrabold">{idx + 1}</span>
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">{x.t}</div>
                        <div className="rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-semibold text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200">
                          {x.m}
                        </div>
                      </div>
                      <div className="mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{x.d}</div>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center justify-center rounded-xl bg-zinc-950 px-5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                >
                  Отправить фото в WhatsApp
                </a>
                <a
                  href={`tel:${siteConfig.phoneE164}`}
                  className="inline-flex min-h-11 flex-col items-center justify-center rounded-xl border border-zinc-200 bg-white/60 px-5 py-2 text-sm font-semibold leading-tight text-zinc-950 backdrop-blur transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950/40 dark:text-zinc-50 dark:hover:bg-zinc-900"
                >
                  <span>Позвонить</span>
                  <span className="whitespace-nowrap text-[11px] font-semibold tabular-nums tracking-tight text-zinc-600 dark:text-zinc-300">
                    {siteConfig.phoneDisplay}
                  </span>
                </a>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950 lg:col-span-5">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-100/70 via-white/0 to-orange-100/60 dark:from-amber-500/10 dark:via-white/0 dark:to-orange-500/10" />
            <div className="relative p-6">
              <div className="text-xs font-semibold uppercase tracking-widest text-zinc-600 dark:text-zinc-300">
                Примеры сообщения
              </div>
              <div className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                Как написать, чтобы ответили быстрее
              </div>

              <div className="mt-4 space-y-3 text-sm leading-6">
                <div className="ml-auto max-w-[92%] rounded-2xl bg-zinc-950 px-4 py-3 text-white dark:bg-white dark:text-zinc-950">
                  Нужна личинка для двери. Вот фото.
                  <br />
                  Нужно: подобрать + заменить.
                </div>
                <div className="max-w-[92%] rounded-2xl border border-zinc-200 bg-white/70 px-4 py-3 text-zinc-800 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/35 dark:text-zinc-200">
                  Ок. Уточни: дверь квартира/офис? И есть ли размеры/маркировка на личинке?
                </div>
                <div className="ml-auto max-w-[92%] rounded-2xl bg-zinc-950 px-4 py-3 text-white dark:bg-white dark:text-zinc-950">
                  Авто: Toyota Camry 2012.
                  <br />
                  Нужно: клеммы/провода.
                  <br />
                  Локация: {siteConfig.city}.
                </div>
              </div>

              <div className="mt-6 text-xs text-zinc-500 dark:text-zinc-400">
                Можно просто фото — если не знаешь параметры, мы уточним.
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section
        eyebrow="Прозрачно"
        title="Как заказать"
        description="Простой процесс — без регистрации и оплаты на сайте."
      >
        <ol className="grid gap-4 lg:grid-cols-2">
          {[
            {
              t: "Запрос",
              d: "Пиши в WhatsApp: что нужно и для чего (можно фото).",
            },
            {
              t: "Подбор",
              d: "Уточним модель/размер/совместимость и предложим варианты.",
            },
            {
              t: "Согласование",
              d: "Наличие/сроки/цена — согласуем до заказа.",
            },
            {
              t: "Выдача",
              d: "Самовывоз или доставка — как удобнее.",
            },
          ].map((s, idx) => (
            <li
              key={s.t}
              className="group relative overflow-hidden rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-amber-100/50 via-white/0 to-orange-100/40 opacity-0 transition-opacity duration-200 group-hover:opacity-100 dark:from-amber-500/10 dark:via-white/0 dark:to-orange-500/10" />
              <div className="relative">
                <div className="flex items-start justify-between gap-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-zinc-950 shadow-sm">
                    <span className="text-sm font-extrabold">{idx + 1}</span>
                  </div>
                  <div className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-semibold text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/40 dark:text-zinc-200">
                    Шаг {idx + 1}
                  </div>
                </div>
                <div className="mt-4 text-base font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                  {s.t}
                </div>
                <div className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{s.d}</div>
                {idx === 0 ? (
                  <div className="mt-5">
                    <a
                      href={siteConfig.whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-10 items-center justify-center rounded-xl bg-zinc-950 px-4 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                    >
                      Написать сейчас
                    </a>
                  </div>
                ) : null}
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
                  className="inline-flex min-h-11 flex-col items-center justify-center rounded-xl border border-zinc-200 bg-white/60 px-5 py-2 text-sm font-semibold leading-tight text-zinc-950 backdrop-blur transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950/40 dark:text-zinc-50 dark:hover:bg-zinc-900"
                >
                  <span>Позвонить</span>
                  <span className="whitespace-nowrap text-[11px] font-semibold tabular-nums tracking-tight text-zinc-600 dark:text-zinc-300">
                    {siteConfig.phoneDisplay}
                  </span>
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
