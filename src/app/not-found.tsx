import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-14 sm:py-18">
      <div className="max-w-xl">
        <div className="text-xs font-semibold uppercase tracking-widest text-amber-600">
          404
        </div>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-5xl">
          Страница не найдена
        </h1>
        <p className="mt-4 text-base leading-7 text-zinc-600 dark:text-zinc-400">
          Возможно, ссылка устарела. Вернись на главную и выбери нужный раздел.
        </p>
        <div className="mt-6">
          <Link
            href="/"
            className="inline-flex h-11 items-center justify-center rounded-xl bg-zinc-950 px-5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            На главную
          </Link>
        </div>
      </div>
    </main>
  );
}
