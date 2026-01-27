import Link from "next/link";
import Image from "next/image";

import { Section } from "@/components/Section";
import { PageHero } from "@/components/sections/PageHero";
import { siteConfig } from "@/lib/site";

export default function UnlockKeysPage() {
  const waWithText = (text: string) =>
    `${siteConfig.whatsappUrl}?text=${encodeURIComponent(text)}`;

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
              className="inline-flex min-h-11 flex-col items-center justify-center rounded-xl bg-white px-5 py-2 text-sm font-semibold leading-tight text-zinc-950 transition-colors hover:bg-zinc-200"
            >
              <span>Вызвать мастера</span>
              <span className="text-[11px] font-semibold tabular-nums tracking-tight text-zinc-600">
                {siteConfig.phoneDisplay}
              </span>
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
        eyebrow="Ситуации"
        title="Частые случаи — и что делаем"
        description="Выбери похожую ситуацию — сориентируем по решению и времени."
      >
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-3">
            {[ 
              {
                t: "Закрылась дверь",
                d: "Оценим замок и откроем аккуратно без лишнего риска.",
                m: "квартира/офис",
                chips: ["дверь захлопнулась", "ключ внутри", "личинка заклинила", "нужно без повреждений"],
              },
              {
                t: "Ключи в машине",
                d: "Откроем авто безопасным способом — без " +
                  "повреждений по возможности.",
                m: "часто",
                chips: ["ключи в салоне", "сел аккумулятор + закрыто", "заблокировался замок", "нужно срочно"],
              },
              {
                t: "Потеряли ключи",
                d: "Подскажем по документам и предложим вариант восстановления.",
                m: "без паники",
                chips: ["потерял все ключи", "нужен дубликат", "нужна замена личинки", "подскажите по документам"],
              },
              {
                t: "Сломался ключ/личинка",
                d: "Достанем обломок, заменим личинку/замок при необходимости.",
                m: "по ситуации",
                chips: ["обломок в личинке", "ключ не поворачивается", "замок клинит", "нужна замена"],
              },
            ].map((x) => (
              <div
                key={x.t}
                className="group rounded-3xl border border-amber-200/70 bg-gradient-to-br from-amber-50/80 via-white/40 to-orange-50/70 p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md dark:border-amber-500/15 dark:from-amber-500/10 dark:via-zinc-950/40 dark:to-orange-500/10"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-zinc-950 shadow-sm">
                    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                      <path
                        d="M12 3v6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                      <path
                        d="M7 9h10v12H7V9Z"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinejoin="round"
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

                <div className="mt-4 flex flex-wrap gap-2">
                  {x.chips.map((chip) => (
                    <a
                      key={chip}
                      href={waWithText(
                        `Здравствуйте! Нужна помощь. Ситуация: ${x.t}. Детали: ${chip}. Локация: ${siteConfig.city}.`
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900/40 dark:text-zinc-200 dark:hover:bg-zinc-900"
                    >
                      {chip}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 lg:col-span-2">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-100/70 via-white/0 to-orange-100/60 dark:from-amber-500/10 dark:via-white/0 dark:to-orange-500/10" />
            <div className="relative">
              <div className="text-xs font-semibold uppercase tracking-widest text-zinc-600 dark:text-zinc-300">
                Быстрый запрос
              </div>
              <div className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                Напишите «что закрыто» + локацию
              </div>
              <div className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                В ответ скажем варианты и ориентир по стоимости до выезда.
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
            </div>
          </div>
        </div>
      </Section>

      <Section
        eyebrow="Подход"
        title="Без повреждений — это не обещание, а метод"
        description="Сначала диагностика замка и доступа, потом аккуратное решение. Если без повреждений нельзя — скажем это до работ."
      >
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {[
              {
                t: "Оценка замка",
                d: "Смотрим тип замка/личинки и выбираем безопасный метод.",
                m: "первый шаг",
              },
              {
                t: "Минимальный риск",
                d: "Не отгибаем дверь и не ломаем, если есть безопасный вариант.",
                m: "бережно",
              },
              {
                t: "Прозрачность",
                d: "Если требуется замена личинки/замка — заранее согласуем.",
                m: "по факту",
              },
              {
                t: "Проверка результата",
                d: "После вскрытия проверим работу замка и дадим рекомендации.",
                m: "контроль",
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
                        d="M20 6 9 17l-5-5"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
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

          <div className="group relative overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950 lg:col-span-5">
            <div className="absolute inset-0">
              <Image
                src="/dvernoy-zamok.jpg"
                alt="Диагностика замка"
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-zinc-950/75 via-zinc-950/25 to-transparent" />
            </div>
            <div className="relative p-6">
              <div className="text-xs font-semibold uppercase tracking-widest text-amber-200">
                Ключевое
              </div>
              <div className="mt-2 text-2xl font-semibold tracking-tight text-white">
                Сначала оценка — потом действие
              </div>
              <div className="mt-3 text-sm leading-6 text-zinc-200">
                Пришли фото замка/двери — подскажем метод и ориентир по цене до выезда.
              </div>
              <div className="mt-6 grid gap-3">
                <a
                  href={waWithText(
                    `Здравствуйте! Нужна помощь с замком. Фото могу отправить. Что закрыто: дверь/авто. Локация: ${siteConfig.city}.`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center justify-center rounded-xl bg-white px-5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
                >
                  Отправить фото в WhatsApp
                </a>
                <a
                  href={`tel:${siteConfig.phoneE164}`}
                  className="inline-flex min-h-11 flex-col items-center justify-center rounded-xl border border-white/20 bg-white/5 px-5 py-2 text-sm font-semibold leading-tight text-white transition-colors hover:bg-white/10"
                >
                  <span>Позвонить</span>
                  <span className="whitespace-nowrap text-[11px] font-semibold tabular-nums tracking-tight text-white/80">
                    {siteConfig.phoneDisplay}
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section
        eyebrow="Основное"
        title="Что можем сделать"
        description="Самые частые ситуации — решаем аккуратно и без лишнего стресса."
      >
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-3 lg:grid-cols-2">
            {[
              {
                t: "Аварийное вскрытие двери",
                d: "Квартира/офис — подбираем метод под замок и ситуацию.",
                m: "аккуратно",
                chips: ["дверь захлопнулась", "ключ потерян", "замок заклинил"],
                i: (
                  <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                    <path
                      d="M8 11V8a4 4 0 0 1 8 0v3"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M7 11h10v9H7v-9Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                  </svg>
                ),
              },
              {
                t: "Вскрытие авто",
                d: "Если ключи внутри/утеряны — поможем открыть без лишнего риска.",
                m: "частый кейс",
                chips: ["ключи в салоне", "закрыто + сел АКБ", "заблокировался замок"],
                i: (
                  <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                    <path
                      d="M7 6h10l2 4v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V10l2-4Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9 14h6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                ),
              },
              {
                t: "Восстановление ключей",
                d: "Оценим вариант по замку/модели и предложим решение.",
                m: "по ситуации",
                chips: ["потерял ключи", "нужен новый ключ", "подскажите по документам"],
                i: (
                  <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                    <path
                      d="M7 14a4 4 0 1 1 4-4"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M11 10h10v4h-3v2h-2v-2h-2v2h-2v-6Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                  </svg>
                ),
              },
              {
                t: "Дубликаты ключей",
                d: "Сделаем дубликат и проверим работу, чтобы не подвёл.",
                m: "надёжно",
                chips: ["нужен дубликат", "ключ с чипом", "по фото/маркировке"],
                i: (
                  <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                    <path
                      d="M7 14a4 4 0 1 1 4-4"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M11 10h8v4h-4v2"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ),
              },
              {
                t: "Замена/ремонт личинки",
                d: "Если замок изношен — подскажем замену и сделаем аккуратно.",
                m: "под ключ",
                chips: ["личинка клинит", "сломался ключ", "нужна замена"],
                i: (
                  <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                    <path
                      d="M12 3v6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M7 9h10v12H7V9Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M10 14h4"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                ),
              },
              {
                t: "Помощь при утере ключей",
                d: "Подскажем, какие документы нужны, и решим задачу.",
                m: "без паники",
                chips: ["потерял все ключи", "замена замка", "временное решение"],
                i: (
                  <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                    <path
                      d="M12 2v2"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M12 7v5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M12 16h.01"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <path
                      d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                  </svg>
                ),
              },
            ].map((x) => (
              <div
                key={x.t}
                className="group rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-zinc-950 shadow-sm">
                    {x.i}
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

                <div className="mt-4 flex flex-wrap gap-2">
                  {(x.chips ?? []).map((chip) => (
                    <a
                      key={chip}
                      href={waWithText(
                        `Здравствуйте! Нужна помощь. Услуга: ${x.t}. Запрос: ${chip}. Локация: ${siteConfig.city}.`
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900/40 dark:text-zinc-200 dark:hover:bg-zinc-900"
                    >
                      {chip}
                    </a>
                  ))}
                </div>
              </div>
            ))}

            <div className="sm:col-span-2 rounded-3xl border border-amber-200 bg-amber-50/60 p-6 text-sm leading-6 text-zinc-800 shadow-sm dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-zinc-200">
              <div className="text-base font-semibold text-zinc-950 dark:text-zinc-50">
                Как правильно называют мастеров и что такое «медвежатник»
              </div>
              <div className="mt-2">
                Мы вынесли это в статью, чтобы на странице было только главное.
              </div>
              <div className="mt-4">
                <a
                  href="https://dzen.ru/a/ZjUjSHGX_QV6juoV?sid=2811169321099841"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 items-center justify-center rounded-xl bg-zinc-950 px-4 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                >
                  Открыть статью
                </a>
              </div>
            </div>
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
        eyebrow="Документы"
        title="Что нужно, чтобы вскрыли замок или восстановили ключи"
        description="Это нужно для безопасности: мастер должен убедиться, что доступ открывают владельцу."
      >
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
              {[
                {
                  t: "Квартира/офис",
                  items: ["Удостоверение личности", "Документ о собственности"],
                  m: "безопасность",
                },
                {
                  t: "Автомобиль",
                  items: ["Удостоверение личности", "Техпаспорт"],
                  m: "важно",
                },
              ].map((b, idx, arr) => (
                <div
                  key={b.t}
                  className={
                    "p-6" +
                    (idx !== arr.length - 1 ? " border-b border-zinc-200 dark:border-zinc-800" : "")
                  }
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="text-base font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                        {b.t}
                      </div>
                      <div className="mt-3 grid gap-2 sm:grid-cols-2">
                        {b.items.map((it) => (
                          <div
                            key={it}
                            className="flex items-center gap-2 rounded-2xl border border-amber-200/70 bg-gradient-to-br from-amber-50/60 via-white/30 to-orange-50/50 px-3 py-2 text-sm leading-6 text-zinc-700 dark:border-amber-500/15 dark:from-amber-500/10 dark:via-zinc-950/40 dark:to-orange-500/10 dark:text-zinc-200"
                          >
                            <span className="inline-flex h-6 w-6 flex-none items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-orange-500 text-xs font-semibold text-zinc-950 shadow-sm">
                              ✓
                            </span>
                            <span>{it}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-semibold text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/40 dark:text-zinc-200">
                      {b.m}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-3 rounded-3xl border border-amber-200 bg-amber-50/60 p-6 text-sm leading-6 text-zinc-800 shadow-sm dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-zinc-200">
              <div className="text-base font-semibold text-zinc-950 dark:text-zinc-50">Если внутри человек</div>
              <div className="mt-2">
                Если внутри пожилой человек или человек с ограниченными возможностями — сначала вызови полицию
                и попроси соседей быть свидетелями.
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 lg:col-span-2">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-100/70 via-white/0 to-orange-100/60 dark:from-amber-500/10 dark:via-white/0 dark:to-orange-500/10" />
            <div className="relative">
              <div className="text-xs font-semibold uppercase tracking-widest text-zinc-600 dark:text-zinc-300">
                Коротко
              </div>
              <div className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                Мы спросим про документы — это нормально
              </div>
              <div className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                Это защита клиента и мастера. Если документов нет под рукой — напиши, подскажем вариант.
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
                {siteConfig.city}. Работаем {siteConfig.hours}.
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section
        eyebrow="Важно"
        title="Гарантии и ограничения"
        description="Честно: что мы гарантируем, а где могут быть нюансы — чтобы не было сюрпризов."
      >
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="grid gap-3 lg:col-span-3">
            <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
              <div className="text-base font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                Гарантируем
              </div>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                {[
                  "Согласуем стоимость до работ — насколько это возможно по ситуации",
                  "Подберём максимально безопасный метод под замок",
                  "После работ проверим результат и объясним, что сделали",
                ].map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-amber-200 bg-amber-50/60 p-6 text-sm leading-6 text-zinc-800 shadow-sm dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-zinc-200">
              <div className="text-base font-semibold text-zinc-950 dark:text-zinc-50">
                Может потребоваться замена
              </div>
              <div className="mt-2">
                Если замок уже повреждён/заклинил или внутри сломан механизм — иногда безопаснее заменить
                личинку/замок. Мы скажем это до работ и согласуем.
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 lg:col-span-2">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-100/70 via-white/0 to-orange-100/60 dark:from-amber-500/10 dark:via-white/0 dark:to-orange-500/10" />
            <div className="relative">
              <div className="text-xs font-semibold uppercase tracking-widest text-zinc-600 dark:text-zinc-300">
                Быстрый запрос
              </div>
              <div className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                Напишите 2 строки — и мы скажем план действий
              </div>
              <div className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                Что закрыто (дверь/авто), что случилось, и локация.
              </div>
              <div className="mt-6 grid gap-3">
                <a
                  href={waWithText(
                    `Здравствуйте! Нужна помощь. Что закрыто: [дверь/авто]. Что случилось: [ситуация]. Локация: ${siteConfig.city}.`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center justify-center rounded-xl bg-zinc-950 px-5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                >
                  Написать в WhatsApp
                </a>
              </div>
              <div className="mt-4 text-xs text-zinc-500 dark:text-zinc-400">
                {siteConfig.city}. Работаем {siteConfig.hours}.
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section
        eyebrow="Цена"
        title="Сколько стоит"
        description="Стоимость зависит от замка/марки авто/года выпуска и сложности работ."
      >
        <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
          <div className="text-sm leading-6 text-zinc-600 dark:text-zinc-400">
            Обычно цену можно назвать после пары уточняющих вопросов: что за замок, какая ситуация,
            где ты находишься. По Алматы ориентиры бывают разные — примерно
            <span className="font-semibold text-zinc-950 dark:text-zinc-50"> от 7000 тг до 150000 тг</span>.
          </div>
        </div>
      </Section>

      <Section
        eyebrow="FAQ"
        title="Частые вопросы"
        description="Коротко и по делу — чтобы заранее понимать процесс."
      >
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="grid gap-3 lg:col-span-3">
            {[
              {
                q: "Ключи остались в салоне — что делать?",
                a: "Не пытайся отжимать дверь. Напиши/позвони — уточним марку и ситуацию и предложим безопасный вариант.",
              },
              {
                q: "Сможете без повреждений?",
                a: "По возможности — да. Сначала оцениваем замок и доступ, потом выбираем метод, чтобы не повредить дверь/замок.",
              },
              {
                q: "Какие данные нужно сразу написать?",
                a: "Локация, что именно закрыто (авто/дверь), что за замок/марка авто, есть ли доступ к документам.",
              },
              {
                q: "Цена фиксированная?",
                a: "Чаще всего зависит от ситуации. Мы стараемся озвучить стоимость до выезда, чтобы без сюрпризов.",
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
                Напишите ситуацию — подскажем лучший вариант
              </div>
              <div className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                Локация, что закрыто (авто/дверь), и что за замок/марка авто.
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

      <Section
        eyebrow="Без лишнего"
        title="3 шага до решения"
        description="Меньше стресса — больше ясности."
      >
        <ol className="grid gap-4 sm:grid-cols-3">
          {[
            {
              t: "Опиши ситуацию",
              d: "Где закрыто и что произошло — 2–3 предложения.",
              m: "быстро",
              i: (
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
              ),
            },
            {
              t: "Скажем цену",
              d: "Озвучим ориентир до выезда, чтобы без сюрпризов.",
              m: "прозрачно",
              i: (
                <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                  <path
                    d="M7 7h10M7 11h10M7 15h6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M6 3h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>
              ),
            },
            {
              t: "Решим на месте",
              d: "Работаем аккуратно и проверяем результат.",
              m: "бережно",
              i: (
                <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                  <path
                    d="M20 6 9 17l-5-5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ),
            },
          ].map((s, idx) => (
            <li
              key={s.t}
              className="group rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-zinc-950 shadow-sm">
                  {s.i}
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
              <div className="mt-4 text-xs font-semibold uppercase tracking-widest text-amber-700 dark:text-amber-300">
                {s.m}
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
