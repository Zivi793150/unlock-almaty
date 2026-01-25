import type { ReactNode } from "react";

import Image from "next/image";

type PageHeroProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  imageSrc: string;
  imageAlt: string;
  footerText?: ReactNode;
  actions?: ReactNode;
};

export function PageHero({
  eyebrow,
  title,
  description,
  imageSrc,
  imageAlt,
  footerText,
  actions,
}: PageHeroProps) {
  return (
    <section className="group relative isolate overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/55 via-zinc-950/35 to-zinc-950/15 dark:from-zinc-950/86 dark:via-zinc-950/76 dark:to-zinc-950" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-14 sm:py-18">
        <div className="max-w-2xl">
          {eyebrow ? (
            <div className="text-xs font-semibold uppercase tracking-widest text-amber-300">
              {eyebrow}
            </div>
          ) : null}

          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            {title}
          </h1>

          {description ? (
            <p className="mt-4 text-base leading-7 text-zinc-200">{description}</p>
          ) : null}

          {actions ? <div className="mt-6">{actions}</div> : null}

          {footerText ? (
            <div className="mt-6 text-sm text-zinc-200">{footerText}</div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
