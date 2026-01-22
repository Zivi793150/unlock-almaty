type PrimaryCTAProps = {
  city: string;
  hours: string;
  phoneE164: string;
  whatsappUrl: string;
};

export function PrimaryCTA({ city, hours, phoneE164, whatsappUrl }: PrimaryCTAProps) {
  return (
    <section className="py-14 sm:py-18">
      <div className="mx-auto max-w-6xl px-4">
        <div className="rounded-3xl border border-zinc-200 bg-gradient-to-br from-zinc-950 to-zinc-800 p-6 text-white dark:border-zinc-800 sm:p-10">
          <div className="grid items-center gap-6 lg:grid-cols-2">
            <div>
              <div className="text-xs font-semibold uppercase tracking-widest text-amber-200">
                Нужна помощь сейчас?
              </div>
              <div className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                Позвони или напиши — подскажем и приедем
              </div>
              <div className="mt-3 text-sm leading-6 text-zinc-200">
                {city}. Работаем {hours}. Выезд от 15 минут (по возможности).
              </div>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
              <a
                href={`tel:${phoneE164}`}
                className="inline-flex h-11 items-center justify-center rounded-xl bg-white px-5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
              >
                Позвонить
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center justify-center rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-5 text-sm font-semibold text-zinc-950 transition-opacity hover:opacity-90"
              >
                WhatsApp
              </a>
            </div>
          </div>
          <div className="mt-6 text-xs text-zinc-300">
            Нажимая на кнопки, ты переходишь в телефон/WhatsApp. Мы не собираем данные на сайте.
          </div>
        </div>
      </div>
    </section>
  );
}
