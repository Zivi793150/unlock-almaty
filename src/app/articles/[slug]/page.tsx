import Link from "next/link";

import { Section } from "@/components/Section";
import { PageHero } from "@/components/sections/PageHero";
import { getArticleBySlug, articles } from "@/lib/articles";

export const dynamic = "force-static";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return (
      <main>
        <Section eyebrow="Статьи" title="Материал не найден">
          <Link
            href="/articles"
            className="inline-flex h-11 items-center justify-center rounded-xl bg-zinc-950 px-5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            Вернуться к статьям
          </Link>
        </Section>
      </main>
    );
  }

  return (
    <main>
      <PageHero
        eyebrow={article.category ?? "Статья"}
        title={<>{article.title}</>}
        description={<>{article.description}</>}
        imageSrc={article.imageSrc ?? "/services.jpg"}
        imageAlt={article.title}
        actions={
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/articles"
              className="inline-flex h-11 items-center justify-center rounded-xl bg-white px-5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
            >
              Назад к статьям
            </Link>
          </div>
        }
        footerText={
          <>
            {article.date} · {article.readTime}
            {typeof article.views === "number" ? <> · {article.views} просмотров</> : null}
          </>
        }
      />

      <Section eyebrow="Материал" title="">
        <article className="prose prose-zinc max-w-none dark:prose-invert">
          {article.content.map((b, idx) => {
            if (b.type === "h2") {
              return <h2 key={idx}>{b.text}</h2>;
            }

            if (b.type === "p") {
              return <p key={idx}>{b.text}</p>;
            }

            if (b.type === "ul") {
              return (
                <ul key={idx}>
                  {b.items.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              );
            }

            if (b.type === "quote") {
              return <blockquote key={idx}>{b.text}</blockquote>;
            }

            if (b.type === "note") {
              return (
                <div
                  key={idx}
                  className="not-prose my-6 rounded-3xl border border-amber-200 bg-amber-50/60 p-6 text-zinc-900 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-zinc-50"
                >
                  <div className="text-sm font-semibold">{b.title}</div>
                  <div className="mt-2 text-sm leading-6 text-zinc-700 dark:text-zinc-200">
                    {b.text}
                  </div>
                </div>
              );
            }

            if (b.type === "cta") {
              return (
                <div
                  key={idx}
                  className="not-prose my-8 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950"
                >
                  <div className="text-base font-semibold text-zinc-950 dark:text-zinc-50">
                    Нужна помощь?
                  </div>
                  <div className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{b.text}</div>
                  <div className="mt-4">
                    <Link
                      href="/unlock-keys"
                      className="inline-flex h-11 items-center justify-center rounded-xl bg-zinc-950 px-5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                    >
                      Вскрытие и ключи
                    </Link>
                  </div>
                </div>
              );
            }

            return null;
          })}
        </article>
      </Section>
    </main>
  );
}
