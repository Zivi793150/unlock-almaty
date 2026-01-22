type AdvantagesRowProps = {
  eyebrow?: string;
  title: string;
  items: string[];
};

export function AdvantagesRow({
  eyebrow = "Преимущества",
  title,
  items,
}: AdvantagesRowProps) {
  return (
    <section className="border-y border-zinc-200 bg-amber-50/60 py-8 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-amber-700 dark:text-amber-300">
              {eyebrow}
            </div>
            <div className="mt-1 text-lg font-semibold text-zinc-950 dark:text-zinc-50">
              {title}
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
          <div
            className="flex flex-wrap items-center justify-between gap-2"
            aria-label="Преимущества"
          >
            {items.map((t) => (
              <div
                key={t}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-sm font-semibold text-zinc-950 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-50"
              >
                <span className="inline-flex h-2 w-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500" />
                {t}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
