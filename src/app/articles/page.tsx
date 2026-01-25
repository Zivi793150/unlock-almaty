import Link from "next/link";

import { Section } from "@/components/Section";
import { PageHero } from "@/components/sections/PageHero";
import { articles } from "@/lib/articles";

export default function ArticlesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Полезное"
        title={<>Статьи</>}
        description={
          <>Здесь будут материалы по ключам, замкам, автоэлектрике и рекомендациям по безопасности.</>
        }
        imageSrc="/services.jpg"
        imageAlt="Сервис и инструменты"
        actions={
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/"
              className="inline-flex h-11 items-center justify-center rounded-xl bg-white px-5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
            >
              На главную
            </Link>
          </div>
        }
      />

      <Section
        eyebrow="Свежие"
        title="Полезные материалы"
        description="Короткие инструкции и рекомендации по ключам, замкам и выездным услугам."
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <a
              key={a.slug}
              href="https://dzen.ru/a/ZjUjSHGX_QV6juoV?sid=2811169321099841"
              target="_blank"
              rel="noreferrer"
              className="group rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950"
            >
              <div className="text-xs font-semibold uppercase tracking-widest text-amber-700 dark:text-amber-300">
                {a.category ?? "Статья"}
              </div>
              <div className="mt-2 text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                {a.title}
              </div>
              <div className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                {a.description}
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-2 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                <span className="inline-flex items-center rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 dark:border-zinc-800 dark:bg-zinc-900/40">
                  {a.date}
                </span>
                <span className="inline-flex items-center rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 dark:border-zinc-800 dark:bg-zinc-900/40">
                  {a.readTime}
                </span>
                {typeof a.views === "number" ? (
                  <span className="inline-flex items-center rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 dark:border-zinc-800 dark:bg-zinc-900/40">
                    {a.views} просмотров
                  </span>
                ) : null}
              </div>
              <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-amber-700 transition-colors group-hover:text-amber-800 dark:text-amber-300 dark:group-hover:text-amber-200">
                Читать
                <span aria-hidden="true">→</span>
              </div>
            </a>
          ))}
        </div>
      </Section>
    </main>
  );
}
