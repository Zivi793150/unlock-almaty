import Link from "next/link";

import { Section } from "@/components/Section";
import { PageHero } from "@/components/sections/PageHero";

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
        eyebrow="В разработке"
        title="Пока пусто — добавим позже"
        description="Можем сделать статьи как статические страницы или подключить CMS, когда понадобится."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex h-11 items-center justify-center rounded-xl bg-zinc-950 px-5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            На главную
          </Link>
        </div>
      </Section>
    </main>
  );
}
