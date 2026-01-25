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
        description="Коротко и по делу — самые частые задачи, которые решаем на выезде и в городе."
      >
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-3 lg:grid-cols-2">
            {[
              {
                t: "Диагностика и ошибки",
                d: "Считываем ошибки, проверяем питание и цепи.",
                m: "на месте",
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
                t: "Запуск авто (АКБ)",
                d: "Прикурим, проверим заряд и причины разряда.",
                m: "частый кейс",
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
                t: "Утечка тока",
                d: "Находим потребителя, из-за которого садится АКБ.",
                m: "точно",
                i: (
                  <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                    <path
                      d="M12 2v6m0 14v-6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M7 5c-2 2-3 4-3 7s1 5 3 7m10-14c2 2 3 4 3 7s-1 5-3 7"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                ),
              },
              {
                t: "Проводка и контакты",
                d: "Ремонт/замена проводки, фишек, разъёмов.",
                m: "аккуратно",
                i: (
                  <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                    <path
                      d="M8 7V4m8 3V4"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M6 7h12v6a6 6 0 0 1-12 0V7Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9 11h6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                ),
              },
              {
                t: "Свет/стартер/генератор",
                d: "Проверяем цепи, реле, предохранители, заряд.",
                m: "быстро",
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
                t: "Установка оборудования",
                d: "Подбор и подключение: регистратор, сигнализация и т.п.",
                m: "под ключ",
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
                  className="inline-flex h-11 items-center justify-center rounded-xl border border-zinc-200 bg-white/60 px-5 text-sm font-semibold text-zinc-950 backdrop-blur transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950/40 dark:text-zinc-50 dark:hover:bg-zinc-900"
                >
                  Позвонить мастеру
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
