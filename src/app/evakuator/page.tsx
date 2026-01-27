import Link from "next/link";
import Image from "next/image";

import { Section } from "@/components/Section";
import { EvakuatorHeroVideo } from "@/components/sections/EvakuatorHeroVideo";
import { siteConfig } from "@/lib/site";

export default function EvakuatorPage() {
  const waWithText = (text: string) =>
    `${siteConfig.whatsappUrl}?text=${encodeURIComponent(text)}`;

  return (
    <main>
      <EvakuatorHeroVideo
        city={siteConfig.city}
        hours={siteConfig.hours}
        phoneE164={siteConfig.phoneE164}
        whatsappUrl={siteConfig.whatsappUrl}
      />

      <Section
        eyebrow="Уточним"
        title="Что спросим при заказе"
        description="Чтобы приехать с правильной техникой и без сюрпризов по цене."
      >
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-3 lg:grid-cols-2">
            {[
              {
                t: "Марка/модель авто",
                d: "Чтобы выбрать правильную технику и способ погрузки.",
                m: "обязательно",
                chips: ["легковая", "кроссовер", "внедорожник", "микроавтобус"],
              },
              {
                t: "Место и направление доставки",
                d: "От этого зависит время и ориентир по цене.",
                m: "адрес",
                chips: ["по городу", "за город", "в сервис", "в другой район"],
              },
              {
                t: "Авто на ходу или нет",
                d: "Если не на ходу — подготовим лебёдку/подкатные.",
                m: "важно",
                chips: ["на ходу", "не на ходу", "после ДТП"],
              },
              {
                t: "Коробка/привод (если важно)",
                d: "Иногда влияет на безопасную погрузку/перевозку.",
                m: "по ситуации",
                chips: ["АКПП", "МКПП", "полный привод"],
              },
              {
                t: "Наличие ключей",
                d: "С ключами проще, но не всегда обязательно — уточним.",
                m: "уточним",
                chips: ["ключи есть", "ключей нет", "руль заблокирован"],
              },
              {
                t: "Пожелания по времени",
                d: "Если срочно — скажем реальный ориентир подачи.",
                m: "срочно",
                chips: ["срочно сейчас", "в течение часа", "на вечер"],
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
                        `Здравствуйте! Нужен эвакуатор. ${chip}. Подача: [адрес]. Куда: [адрес/район]. Авто: [марка/модель].`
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

      <Section
        eyebrow="Прозрачно"
        title="Как проходит работа"
        description="Пара шагов — и машина уже едет туда, куда нужно."
      >
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
              <ol className="relative space-y-5 border-l border-zinc-200 pl-7 dark:border-zinc-800">
                {[
                  {
                    t: "Связь",
                    d: "Звонок/WhatsApp — уточняем авто и точку подачи.",
                  },
                  {
                    t: "Цена до подачи",
                    d: "Ориентир по стоимости — до выезда, без сюрпризов.",
                  },
                  {
                    t: "Подача и погрузка",
                    d: "Подбираем способ погрузки, фиксируем авто.",
                  },
                  {
                    t: "Доставка",
                    d: "Везём в нужную точку и выгружаем безопасно.",
                  },
                ].map((s, idx) => (
                  <li key={s.t} className="relative">
                    <span className="absolute -left-10 top-0 inline-flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-orange-500 text-xs font-semibold text-zinc-950 shadow-sm">
                      {idx + 1}
                    </span>
                    <div className="text-base font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                      {s.t}
                    </div>
                    <div className="mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{s.d}</div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 lg:col-span-2 lg:sticky lg:top-24 lg:self-start">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-100/70 via-white/0 to-orange-100/60 dark:from-amber-500/10 dark:via-white/0 dark:to-orange-500/10" />
            <div className="relative">
              <div className="text-xs font-semibold uppercase tracking-widest text-zinc-600 dark:text-zinc-300">
                Контроль
              </div>
              <div className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                Безопасность авто — приоритет
              </div>
              <div className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                Уточним нюансы, чтобы бережно погрузить и закрепить без риска для обвеса.
              </div>
              <div className="mt-6 grid gap-3">
                <a
                  href={waWithText(
                    `Здравствуйте! Нужен эвакуатор (бережно). Авто: [марка/модель]. Клиренс/обвес: [да/нет]. Подача: [адрес]. Куда: [адрес/район].`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center justify-center rounded-xl bg-zinc-950 px-5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                >
                  Написать в WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section
        eyebrow="Бережно"
        title="Бережная погрузка и фиксация"
        description="Аккуратная погрузка — это техника и опыт. Мы сразу выбираем безопасный способ."
      >
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-3">
            {[
              {
                t: "Лебёдка и направляющие",
                d: "Без рывков — чтобы не повредить бампер/пороги.",
                m: "плавно",
              },
              {
                t: "Подкатные под колёса",
                d: "Если колёса не крутятся или авто заблокировано.",
                m: "решаем",
              },
              {
                t: "Низкий клиренс",
                d: "Угол заезда и точки упора — критично для обвеса.",
                m: "важно",
              },
              {
                t: "Фиксация ремнями",
                d: "Надёжно фиксируем авто на платформе перед перевозкой.",
                m: "безопасно",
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
                <div className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{x.d}</div>
              </div>
            ))}

            <div className="sm:col-span-2 rounded-3xl border border-amber-200 bg-amber-50/60 p-6 text-sm leading-6 text-zinc-800 shadow-sm dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-zinc-200">
              <div className="text-base font-semibold text-zinc-950 dark:text-zinc-50">Если авто после ДТП</div>
              <div className="mt-2">
                Напиши/пришли фото — подберём подачу так, чтобы не усугубить повреждения.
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
                Скажи клиренс/паркинг — и мы подберём подачу
              </div>
              <div className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                Если есть обвес/низкая посадка — это важно.
              </div>
              <div className="mt-6 grid gap-3">
                <a
                  href={waWithText(
                    `Здравствуйте! Нужен эвакуатор. Важно: бережная погрузка. Авто: [марка/модель]. Клиренс/обвес: [да/нет]. Условия: [паркинг/двор]. Подача: [адрес]. Куда: [адрес/район].`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center justify-center rounded-xl bg-zinc-950 px-5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                >
                  Написать в WhatsApp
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
        eyebrow="Перед выездом"
        title="2 фото — и мы скажем точную подачу"
        description="Чтобы не ошибиться с техникой и не рисковать кузовом/обвесом."
      >
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
              {[
                {
                  t: "Фото авто сбоку",
                  d: "Виден клиренс/обвес и как стоит машина.",
                  m: "№1",
                },
                {
                  t: "Фото подъезда/места",
                  d: "Двор/паркинг/заезд — чтобы понять манёвр.",
                  m: "№2",
                },
                {
                  t: "Если не на ходу",
                  d: "Скажи про блокировку руля/колёс — привезём подкатные.",
                  m: "важно",
                },
                {
                  t: "Паркинг",
                  d: "Высота/шлагбаум/узкий проезд могут влиять на подачу.",
                  m: "нюанс",
                },
              ].map((x, idx, arr) => (
                <div
                  key={x.t}
                  className={
                    "p-6" +
                    (idx !== arr.length - 1 ? " border-b border-zinc-200 dark:border-zinc-800" : "")
                  }
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-base font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                        {x.t}
                      </div>
                      <div className="mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{x.d}</div>
                    </div>
                    <div className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-semibold text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/40 dark:text-zinc-200">
                      {x.m}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 lg:col-span-2">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-100/70 via-white/0 to-orange-100/60 dark:from-amber-500/10 dark:via-white/0 dark:to-orange-500/10" />
            <div className="relative">
              <div className="text-xs font-semibold uppercase tracking-widest text-zinc-600 dark:text-zinc-300">
                Сообщение
              </div>
              <div className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                «Нужен эвакуатор — бережно»
              </div>
              <div className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                <div className="rounded-2xl border border-zinc-200 bg-white/60 p-4 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/40">
                  Подача: [адрес]
                  <br />
                  Куда: [адрес/район]
                  <br />
                  Авто: [марка/модель]
                  <br />
                  Клиренс/обвес: [да/нет]
                  <br />
                  Условия: [паркинг/узкий двор]
                </div>
              </div>
              <div className="mt-6 grid gap-3">
                <a
                  href={waWithText(
                    `Здравствуйте! Нужен эвакуатор (бережная погрузка).
Подача: [адрес]
Куда: [адрес/район]
Авто: [марка/модель]
Клиренс/обвес: [да/нет]
Условия: [паркинг/узкий двор]
Фото авто сбоку: [прикреплю]
Фото места/заезда: [прикреплю]`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center justify-center rounded-xl bg-zinc-950 px-5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                >
                  Шаблон: 2 фото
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
                Это экономит время и снижает риск для обвеса.
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section
        eyebrow="Стоимость"
        title="От чего зависит цена"
        description="Не называем цифры «с потолка» — цена зависит от условий."
      >
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-3">
            {[
              {
                t: "Расстояние",
                d: "Адрес подачи + куда везти (по городу/за город).",
                m: "главное",
                chips: ["по городу", "за город", "в сервис"],
              },
              {
                t: "Состояние авто",
                d: "На ходу или нет: потребуется лебёдка/подкатные.",
                m: "важно",
                chips: ["на ходу", "не на ходу", "после ДТП"],
              },
              {
                t: "Доступ к колёсам/рулю",
                d: "Если руль заблокирован или колёса не крутятся — нужно другое решение.",
                m: "по ситуации",
                chips: ["руль заблокирован", "колёса не крутятся", "паркинг"],
              },
              {
                t: "Условия подъезда",
                d: "Двор/паркинг/узкий проезд могут влиять на подачу.",
                m: "уточним",
                chips: ["узкий двор", "паркинг", "эвакуатор не подъезжает близко"],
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
                        `Здравствуйте! Нужен эвакуатор. Уточнение по цене/условиям: ${chip}. Подача: [адрес]. Куда: [адрес/район]. Авто: [марка/модель].`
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
                Примеры кейсов
              </div>
              <div className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                Скажи ситуацию — и мы назовём ориентир
              </div>
              <div className="mt-3 space-y-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                {[
                  "ДТП / авто не на ходу",
                  "Сел аккумулятор — нужно перевезти",
                  "Паркинг / узкий двор",
                  "Колёса заблокированы",
                ].map((t) => (
                  <a
                    key={t}
                    href={waWithText(
                      `Здравствуйте! Нужен эвакуатор. Ситуация: ${t}. Подача: [адрес]. Куда: [адрес/район]. Авто: [марка/модель].`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="block w-full rounded-2xl border border-amber-200/70 bg-gradient-to-br from-amber-50/80 via-white/40 to-orange-50/70 p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md dark:border-amber-500/15 dark:from-amber-500/10 dark:via-zinc-950/40 dark:to-orange-500/10"
                  >
                    {t}
                  </a>
                ))}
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
                Чем точнее вводные — тем точнее ориентир по цене.
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section
        eyebrow="Шаблон"
        title="Что написать в WhatsApp"
        description="Скопируй и отправь — мы ответим быстрее."
      >
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="grid gap-3 lg:col-span-3 sm:grid-cols-2">
            {[
              {
                t: "Локация",
                d: "Адрес подачи + ориентир (двор/паркинг).",
                m: "обязательно",
              },
              {
                t: "Куда везти",
                d: "Адрес доставки или район.",
                m: "маршрут",
              },
              {
                t: "Состояние",
                d: "На ходу/не на ходу, есть ли блокировка руля/колёс.",
                m: "важно",
              },
              {
                t: "Авто",
                d: "Марка/модель, при необходимости — примерный вес/класс.",
                m: "точно",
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
                        d="M12 5v14"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                      <path
                        d="M5 12h14"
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

          <div className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 lg:col-span-2">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-100/70 via-white/0 to-orange-100/60 dark:from-amber-500/10 dark:via-white/0 dark:to-orange-500/10" />
            <div className="relative">
              <div className="text-xs font-semibold uppercase tracking-widest text-zinc-600 dark:text-zinc-300">
                Сообщение
              </div>
              <div className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                «Нужен эвакуатор»
              </div>
              <div className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                <div className="rounded-2xl border border-zinc-200 bg-white/60 p-4 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/40">
                  Подача: [адрес]
                  <br />
                  Куда: [адрес/район]
                  <br />
                  Авто: [марка/модель]
                  <br />
                  На ходу: да/нет
                  <br />
                  Особенности: паркинг/узкий двор/блокировка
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

                <a
                  href={waWithText(
                    `Здравствуйте! Нужен эвакуатор.\nПодача: [адрес]\nКуда: [адрес/район]\nАвто: [марка/модель]\nНа ходу: да/нет\nОсобенности: [паркинг/узкий двор/блокировка]`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center justify-center rounded-xl border border-zinc-200 bg-white/60 px-5 text-sm font-semibold text-zinc-950 backdrop-blur transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950/40 dark:text-zinc-50 dark:hover:bg-zinc-900"
                >
                  Шаблон: стандарт
                </a>

                <a
                  href={waWithText(
                    `Здравствуйте! Нужен эвакуатор (авто НЕ на ходу).\nПодача: [адрес]\nКуда: [адрес/район]\nАвто: [марка/модель]\nСостояние: не на ходу / после ДТП\nОсобенности: [лебёдка/подкатные/блокировка]`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center justify-center rounded-xl border border-zinc-200 bg-white/60 px-5 text-sm font-semibold text-zinc-950 backdrop-blur transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950/40 dark:text-zinc-50 dark:hover:bg-zinc-900"
                >
                  Шаблон: не на ходу
                </a>

                <a
                  href={waWithText(
                    `Здравствуйте! Нужен эвакуатор (паркинг/узкий двор).\nПодача: [адрес]\nКуда: [адрес/район]\nАвто: [марка/модель]\nУсловия: паркинг/узкий проезд\nНюансы: [высота/шлагбаум/место для погрузки]`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center justify-center rounded-xl border border-zinc-200 bg-white/60 px-5 text-sm font-semibold text-zinc-950 backdrop-blur transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950/40 dark:text-zinc-50 dark:hover:bg-zinc-900"
                >
                  Шаблон: паркинг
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
                Работаем {siteConfig.hours}. Подача по возможности от 15 минут.
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section
        eyebrow="FAQ"
        title="Частые вопросы"
        description="Чтобы заранее понимать, что влияет на подачу и цену."
      >
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="grid gap-3 lg:col-span-3">
            {[
              {
                q: "Что влияет на стоимость эвакуатора?",
                a: "Марка/вес авто, расстояние, состояние (на ходу или нет), доступ к колесам/рулю, условия подъезда и погрузки.",
              },
              {
                q: "Можно ли назвать цену до выезда?",
                a: "Да — после пары вопросов дадим ориентир. В сложных случаях попросим фото/видео, чтобы не ошибиться.",
              },
              {
                q: "Нужны ли ключи?",
                a: "Желательно, но не всегда обязательно. Скажи сразу, если ключей нет или авто заблокировано — подскажем вариант.",
              },
              {
                q: "Если авто не на ходу / заблокированы колёса — вы справитесь?",
                a: "Часто да. Важно заранее сказать о блокировке, чтобы приехать с правильным оборудованием.",
              },
              {
                q: "Сколько ждать подачу?",
                a: "По возможности — от 15 минут. Точное время зависит от района и загрузки. Сразу скажем ориентир.",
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
                Быстрый заказ
              </div>
              <div className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                Напишите локацию и куда везти — ответим сразу
              </div>
              <div className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                Марка/модель, состояние (на ходу/нет), адрес подачи и адрес доставки.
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
                Работаем {siteConfig.hours}. Подача по возможности от 15 минут.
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
