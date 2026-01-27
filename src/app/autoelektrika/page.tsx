import Link from "next/link";
import Image from "next/image";

import { Section } from "@/components/Section";
import { PageHero } from "@/components/sections/PageHero";
import { siteConfig } from "@/lib/site";

export default function AutoElektrikaPage() {
  const waWithText = (text: string) =>
    `${siteConfig.whatsappUrl}?text=${encodeURIComponent(text)}`;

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
            Диагностика, запуск, поиск неисправностей и мелкий ремонт на месте. Быстро приедем и объясним
            поломку и стоимость. Работаем со спецтехникой, фурами, тягачами, промышленными агрегатами,
            лодками, гибридами и электрокарами.
          </>
        }
        imageSrc="/диагностика.jpg"
        imageAlt="Диагностика авто"
        actions={
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={`tel:${siteConfig.phoneE164}`}
              className="inline-flex min-h-11 flex-col items-center justify-center rounded-xl bg-white px-5 py-2 text-sm font-semibold leading-tight text-zinc-950 transition-colors hover:bg-zinc-200"
            >
              <span>Позвонить мастеру</span>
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
      >
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-3 lg:grid-cols-2">
            {[
              {
                t: "Запуск и диагностика автомобиля на месте",
                d: "Компьютерная диагностика, Check Engine, проверка стартера и генератора.",
                m: "диагностика",
                chips: ["check engine", "не заводится", "стартер/генератор", "ошибки"],
                i: (
                  <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                    <path
                      d="M7 7h10M7 11h6M7 15h8"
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
                t: "Ремонт и обслуживание автоэлектрики",
                d: "Электропроводка, короткие замыкания, автопечка, бензонасос.",
                m: "ремонт",
                chips: ["коротит", "проводка", "печка", "бензонасос"],
                i: (
                  <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                    <path
                      d="M13 2 4 14h7l-1 8 10-14h-7l0-6Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                  </svg>
                ),
              },
              {
                t: "Сигнализация и мультимедиа",
                d: "Установка, настройка и отключение сигнализации, автомагнитолы.",
                m: "установка",
                chips: ["сигнализация", "магнитола", "настройка", "отключение"],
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
                t: "Восстановление электроники автомобиля на месте",
                d: "Прошивка иммобилайзеров, чипов, ЭБУ, чип‑тюнинг.",
                m: "электроника",
                chips: ["иммобилайзер", "эбу", "прошивка", "чип-тюнинг"],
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
                    <path
                      d="M7 20l-2 2"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                ),
              },
              {
                t: "Обслуживание аккумулятора и пусковой системы",
                d: "Проверка аккумулятора, генератора, запуск при разрядке, замена аккумулятора.",
                m: "аккумулятор",
                chips: ["сел аккумулятор", "нет зарядки", "пуск", "замена акб"],
                i: (
                  <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                    <path
                      d="M7 7h10v10H7V7Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9 5V4m6 1V4m-5 8h4"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                ),
              },
              {
                t: "Мелкий ремонт и экстренные работы на месте",
                d: "Замена предохранителей, ламп, ремонт проводки, устранение мелких неисправностей.",
                m: "экстренно",
                chips: ["предохранитель", "лампы", "мелкий ремонт", "срочно"],
                i: (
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
                        `Здравствуйте! Нужна автоэлектрика. Симптом/задача: ${chip}. Авто: [марка/модель]. Локация: ${siteConfig.city}.`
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

          <div className="group relative overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950 lg:col-span-2">
            <div className="absolute inset-0">
              <Image
                src="/аккумулятор.jpg"
                alt="Аккумулятор и запуск авто"
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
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
        eyebrow="Выгода"
        title="Почему выгодно вызвать автоэлектрика?"
        description="Выездной мастер часто экономит деньги и время — без лишней логистики."
      >
        <div className="overflow-hidden rounded-3xl border border-amber-200/70 bg-gradient-to-br from-amber-50/70 via-white/40 to-orange-50/70 shadow-sm dark:border-amber-500/15 dark:from-amber-500/10 dark:via-zinc-950/40 dark:to-orange-500/10">
          {[
            {
              t: "Вы не платите за эвакуатор",
              d: "Эвакуатор стоит от 15 000 ₸ и выше — выездной автоэлектрик решает проблему на месте.",
              m: "экономия",
            },
            {
              t: "Без очередей и ожидания",
              d: "Мастер приезжает к вам и сразу приступает к ремонту.",
              m: "быстро",
            },
            {
              t: "Профессиональный автоэлектрик",
              d: "Выездной автоэлектрик — специалист с опытом работы с электроникой и ЭБУ.",
              m: "опыт",
            },
            {
              t: "Решение проблемы на месте",
              d: "Вам не нужно ехать в сервис и ждать своей очереди — мастер приезжает к вам и устраняет неисправность сразу.",
              m: "удобно",
            },
          ].map((x, idx, arr) => (
            <div
              key={x.t}
              className={
                "p-6" +
                (idx !== arr.length - 1 ? " border-b border-amber-200/60 dark:border-amber-500/10" : "")
              }
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-base font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                    {x.t}
                  </div>
                  <div className="mt-1 text-sm leading-6 text-zinc-700 dark:text-zinc-300">{x.d}</div>
                </div>
                <div className="rounded-full border border-zinc-200 bg-white/60 px-3 py-1 text-xs font-semibold text-zinc-700 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/40 dark:text-zinc-200">
                  {x.m}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Цена"
        title="Стоимость услуг"
        description="Прозрачные условия: выезд, диагностика и работы — до начала всё озвучиваем."
      >
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950 lg:col-span-3">
            {[
              {
                t: "Выезд автоэлектрика по Алматы",
                p: "5 000 ₸",
                d: "Оплата за выезд мастера к вам на место.",
              },
              {
                t: "Компьютерная диагностика",
                p: "5 000 ₸",
                d: "Мастер приезжает, подключает сканер, считывает ошибки и сообщает причину неисправности. Устранение в стоимость не входит.",
              },
              {
                t: "Контактная (ручная) диагностика",
                p: "15 000 ₸",
                d: "Проводится, если в автомобиле отсутствует разъём OBD2 или требуется проверка проводки и цепей вручную.",
              },
              {
                t: "Устранение неисправности",
                p: "от 25 000 ₸",
                d: "Даже если работа занимает несколько секунд (например, замена предохранителя), оплата производится полностью — вы платите за опыт, знания, выезд и потраченное время мастера.",
              },
            ].map((x, idx, arr) => (
              <div
                key={x.t}
                className={
                  "p-6" + (idx !== arr.length - 1 ? " border-b border-zinc-200/70 dark:border-zinc-800/70" : "")
                }
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-base font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                      {x.t}
                    </div>
                    <div className="mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{x.d}</div>
                  </div>
                  <div className="whitespace-nowrap rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-semibold tabular-nums text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/40 dark:text-zinc-200">
                    {x.p}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-orange-200/80 bg-gradient-to-br from-orange-50/70 via-white/40 to-amber-50/70 p-6 shadow-sm dark:border-orange-500/15 dark:from-orange-500/10 dark:via-zinc-950/40 dark:to-amber-500/10 lg:col-span-2">
            <div className="text-xs font-semibold uppercase tracking-widest text-zinc-600 dark:text-zinc-300">
              Важно
            </div>
            <div className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
              Условия и подтверждение
            </div>
            <div className="mt-3 text-sm leading-6 text-zinc-700 dark:text-zinc-300">
              Предупреждение: все разговоры фиксируются аудио, видео и переписка в WhatsApp. В случае ложного
              вызова взимается оплата 5 000 ₸. Если вы согласны с условиями, отправьте ваше местоположение.
            </div>
            <div className="mt-6 grid gap-3">
              <a
                href={waWithText(
                  `Здравствуйте! Согласен(на) с условиями. Отправляю местоположение. Авто: [марка/модель/год]. Симптом: [что происходит]. Локация: ${siteConfig.city}.`
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center justify-center rounded-xl bg-zinc-950 px-5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                Отправить местоположение
              </a>
              <a
                href={`tel:${siteConfig.phoneE164}`}
                className="inline-flex min-h-11 flex-col items-center justify-center rounded-xl border border-zinc-200 bg-white/60 px-5 py-2 text-sm font-semibold leading-tight text-zinc-950 backdrop-blur transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950/40 dark:text-zinc-50 dark:hover:bg-zinc-900"
              >
                <span>Позвонить мастеру</span>
                <span className="whitespace-nowrap text-[11px] font-semibold tabular-nums tracking-tight text-zinc-600 dark:text-zinc-300">
                  {siteConfig.phoneDisplay}
                </span>
              </a>
            </div>
          </div>
        </div>
      </Section>

      <Section
        eyebrow="Диагностика"
        title="Диагностика за 15–40 минут"
        description="Быстро определяем причину и предлагаем варианты решения."
      >
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <div className="rounded-3xl border border-amber-200/70 bg-gradient-to-br from-amber-50/80 via-white/40 to-orange-50/70 p-6 shadow-sm dark:border-amber-500/15 dark:from-amber-500/10 dark:via-zinc-950/40 dark:to-orange-500/10">
              <ol className="relative space-y-4 border-l border-amber-200/70 pl-7 dark:border-amber-500/15">
                {[
                  {
                    t: "АКБ + заряд",
                    d: "Пуск, напряжение, заряд/разряд.",
                    m: "основа",
                  },
                  {
                    t: "Утечка тока",
                    d: "Если садится за ночь — найдём потребителя.",
                    m: "точно",
                  },
                  {
                    t: "Ошибки и цепи",
                    d: "Считывание/питание/предохранители.",
                    m: "по факту",
                  },
                  {
                    t: "Контакты и массы",
                    d: "Окисления, клеммы, массы, разъёмы.",
                    m: "часто",
                  },
                ].map((x, idx) => (
                  <li key={x.t} className="relative">
                    <span className="absolute -left-10 top-0 inline-flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-orange-500 text-xs font-semibold text-zinc-950 shadow-sm">
                      {idx + 1}
                    </span>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-base font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                          {x.t}
                        </div>
                        <div className="mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{x.d}</div>
                      </div>
                      <div className="mt-0.5 rounded-full border border-zinc-200 bg-white/60 px-3 py-1 text-xs font-semibold text-zinc-700 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/40 dark:text-zinc-200">
                        {x.m}
                      </div>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50/60 p-4 text-sm leading-6 text-zinc-800 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-zinc-200">
                <span className="font-semibold text-zinc-950 dark:text-zinc-50">Итог:</span> причина + варианты + стоимость
                до начала работ.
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
                3 строки — и мы скажем, что делать
              </div>
              <div className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                Марка/модель, симптом, локация.
              </div>
              <div className="mt-6 grid gap-3">
                <a
                  href={waWithText(
                    `Здравствуйте! Нужна автоэлектрика. Авто: [марка/модель/год]. Симптом: [что происходит]. Локация: ${siteConfig.city}.`
                  )}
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
        eyebrow="Важно"
        title="Красные флаги"
        description="Если есть эти признаки — лучше не экспериментировать и вызвать мастера."
      >
        <div className="overflow-hidden rounded-3xl border border-orange-200/80 bg-gradient-to-br from-orange-50/70 via-white/40 to-amber-50/70 shadow-sm dark:border-orange-500/15 dark:from-orange-500/10 dark:via-zinc-950/40 dark:to-amber-500/10">
          {[
            {
              t: "Запах гари / дым",
              d: "Сразу выключи питание и не пробуй заводить повторно.",
              m: "опасно",
            },
            {
              t: "Коротит проводка",
              d: "Искры/плавится изоляция — нужен поиск точки замыкания.",
              m: "срочно",
            },
            {
              t: "Сильный разряд АКБ",
              d: "Если садится быстро — причина обычно не в батарее.",
              m: "часто",
            },
          ].map((x, idx, arr) => (
            <div
              key={x.t}
              className={
                "p-6" +
                (idx !== arr.length - 1 ? " border-b border-orange-200/60 dark:border-orange-500/10" : "")
              }
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-base font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                    {x.t}
                  </div>
                  <div className="mt-1 text-sm leading-6 text-zinc-700 dark:text-zinc-300">{x.d}</div>
                </div>
                <div className="rounded-full border border-zinc-200 bg-white/60 px-3 py-1 text-xs font-semibold text-zinc-700 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/40 dark:text-zinc-200">
                  {x.m}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Прозрачно"
        title="Как проходит работа"
        description="Чтобы клиент понимал процесс — и доверял."
      >
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              t: "Связь",
              d: "Звонок или WhatsApp — уточняем симптомы и авто.",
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
                  <path
                    d="M7 20l-2 2"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              ),
            },
            {
              t: "Выезд + диагностика",
              d: "Приезжаем, проверяем питание, цепи, ошибки.",
              i: (
                <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                  <path
                    d="M12 2v4"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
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
              t: "Смета",
              d: "Озвучиваем варианты, сроки и стоимость до начала работ.",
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
              t: "Решение",
              d: "Делаем работу и проверяем результат: запуск, заряд, свет.",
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
            </li>
          ))}
        </ol>
      </Section>

      <Section
        eyebrow="FAQ"
        title="Частые вопросы"
        description="Короткие ответы — чтобы заранее понимать, что и как делаем."
      >
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="grid gap-3 lg:col-span-3">
            {[
              {
                q: "Что написать в WhatsApp, чтобы вы быстрее сориентировались?",
                a: "Марку/модель/год, что именно происходит (не заводится/мигает ошибка/нет света), и где вы находитесь. Если есть — фото панели приборов или код ошибки.",
              },
              {
                q: "Вы называете цену заранее?",
                a: "Да — после первичной диагностики озвучиваем варианты и стоимость. Без согласования работу не начинаем.",
              },
              {
                q: "Сколько по времени занимает диагностика?",
                a: "Обычно 15–40 минут, зависит от симптомов и доступа к узлам. Простые кейсы (АКБ/контакты/предохранители) часто решаются быстрее.",
              },
              {
                q: "Можно ли сделать всё на месте?",
                a: "Чаще всего — да: запуск, утечка тока, мелкая проводка, реле/предохранители, проверки стартера/генератора. Если нужна сложная разборка или редкая деталь — подскажем лучший вариант.",
              },
              {
                q: "Что если проблема повторится?",
                a: "Мы проверяем результат после работ (запуск/заряд/нагрузка/контрольные замеры) и объясняем причину — чтобы неисправность не возвращалась.",
              },
            ].map((x) => (
              <details
                key={x.q}
                className="group rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm open:shadow-md dark:border-zinc-800 dark:bg-zinc-950"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-3">
                  <div className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                    {x.q}
                  </div>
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
                    <div className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                      {x.a}
                    </div>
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
                Напишите 3 строки — и мы скажем, что делать дальше
              </div>
              <div className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                Марка/модель, симптом, локация. Можно прикрепить фото панели приборов.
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
                  <span>Позвонить мастеру</span>
                  <span className="whitespace-nowrap text-[11px] font-semibold tabular-nums tracking-tight text-zinc-600 dark:text-zinc-300">
                    {siteConfig.phoneDisplay}
                  </span>
                </a>
              </div>
              <div className="mt-4 text-xs text-zinc-500 dark:text-zinc-400">
                Работаем {siteConfig.hours}. Выезд по возможности от 15 минут.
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
