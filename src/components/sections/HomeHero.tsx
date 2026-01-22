import Image from "next/image";

type HomeHeroProps = {
  city: string;
  phoneE164: string;
  phoneDisplay: string;
  whatsappUrl: string;
};

export function HomeHero({
  city,
  phoneE164,
  phoneDisplay,
  whatsappUrl,
}: HomeHeroProps) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-amber-50 via-white to-white dark:from-zinc-950 dark:via-zinc-950 dark:to-zinc-950" />
      <div className="absolute -top-24 right-[-10%] -z-10 h-72 w-72 rounded-full bg-amber-300/40 blur-3xl dark:bg-amber-500/10" />
      <div className="absolute -bottom-24 left-[-10%] -z-10 h-72 w-72 rounded-full bg-orange-300/40 blur-3xl dark:bg-orange-500/10" />

      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:py-18 lg:grid-cols-2">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-300">
            <span>{city}</span>
            <span className="text-amber-400/80">•</span>
            <span>Круглосуточно</span>
            <span className="text-amber-400/80">•</span>
            <span>Выезд от 15 минут</span>
          </div>

          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-5xl">
            Быстрая помощь на дороге и дома:
            <span className="block bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
              автоэлектрика, вскрытие, ключи, эвакуатор
            </span>
          </h1>
          <p className="mt-4 text-base leading-7 text-zinc-600 dark:text-zinc-400">
            Приезжаем, быстро оцениваем ситуацию и предлагаем понятное решение. Без лишних
            обещаний: сначала уточняем детали — потом выезд.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={`tel:${phoneE164}`}
              className="inline-flex h-11 items-center justify-center rounded-xl bg-zinc-950 px-5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              Позвонить: {phoneDisplay}
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center justify-center rounded-xl border border-zinc-200 px-5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-50 dark:hover:bg-zinc-900"
            >
              Написать в WhatsApp
            </a>
          </div>

          <div className="mt-6 text-sm text-zinc-600 dark:text-zinc-400">
            Экстренные случаи решаем максимально быстро — главное, чтобы ты сразу дал локацию и
            коротко описал проблему.
          </div>
        </div>

        <div className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
          <div className="absolute inset-0">
            <Image
              src="/hero.png"
              alt="Мастер помогает на месте"
              fill
              priority
              className="object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-zinc-950/70 via-zinc-950/35 to-transparent" />
          </div>

          <div className="relative p-6">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
            <div className="text-sm font-semibold text-white">
              Быстрый запрос
            </div>
            <p className="mt-1 text-sm leading-6 text-zinc-200">
              Напиши в WhatsApp: что случилось и где ты находишься.
            </p>

            <div className="mt-5 grid gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center justify-center rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-5 text-sm font-semibold text-zinc-950 transition-opacity hover:opacity-90"
              >
                Открыть WhatsApp
              </a>
              <a
                href={`tel:${phoneE164}`}
                className="inline-flex h-11 items-center justify-center rounded-xl border border-white/25 bg-white/5 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Или позвонить
              </a>
            </div>

            <div className="mt-6 rounded-2xl border border-white/15 bg-white/5 p-4 text-sm text-zinc-200">
              <div className="font-semibold text-white">Что указать в сообщении</div>
              <div className="mt-1 text-sm text-zinc-200/80">
                Локация, марка авто (если авто), что произошло, есть ли ключи/доступ.
              </div>
            </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
