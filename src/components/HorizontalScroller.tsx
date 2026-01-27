"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type HorizontalScrollerProps = {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  showHint?: boolean;
  hintText?: string;
};

export function HorizontalScroller({
  children,
  className,
  innerClassName,
  showHint = true,
  hintText = "Листай →",
}: HorizontalScrollerProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      setCanLeft(el.scrollLeft > 0);
      setCanRight(el.scrollLeft < max - 1);
    };

    update();
    el.addEventListener("scroll", update, { passive: true });

    const ro = new ResizeObserver(update);
    ro.observe(el);

    return () => {
      el.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, []);

  const scrollByPx = (dir: "left" | "right") => {
    const el = ref.current;
    if (!el) return;

    const amount = Math.max(240, Math.round(el.clientWidth * 0.8));
    el.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
  };

  return (
    <div className={`group relative ${className ?? ""}`.trim()}>
      <div
        ref={ref}
        className={`flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory scroll-px-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
          innerClassName ?? ""
        }`.trim()}
      >
        {children}
      </div>

      {canLeft ? (
        <button
          type="button"
          aria-label="Прокрутить влево"
          onClick={() => scrollByPx("left")}
          className="absolute left-2 top-1/2 z-10 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white/90 shadow-sm backdrop-blur transition-all hover:bg-white md:opacity-0 md:group-hover:opacity-100 dark:border-zinc-800 dark:bg-zinc-950/70 dark:hover:bg-zinc-950"
        >
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 text-zinc-700 dark:text-zinc-200" aria-hidden="true">
            <path
              d="M14 6 8 12l6 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      ) : null}

      {canRight ? (
        <button
          type="button"
          aria-label="Прокрутить вправо"
          onClick={() => scrollByPx("right")}
          className="absolute right-2 top-1/2 z-10 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white/90 shadow-sm backdrop-blur transition-all hover:bg-white md:opacity-0 md:group-hover:opacity-100 dark:border-zinc-800 dark:bg-zinc-950/70 dark:hover:bg-zinc-950"
        >
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 text-zinc-700 dark:text-zinc-200" aria-hidden="true">
            <path
              d="M10 6l6 6-6 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      ) : null}

      <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-white via-white/80 to-transparent dark:from-zinc-950 dark:via-zinc-950/75" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white via-white/80 to-transparent dark:from-zinc-950 dark:via-zinc-950/75" />

      {showHint && canRight ? (
        <div className="pointer-events-none absolute bottom-2 right-12 hidden items-center gap-2 rounded-full border border-zinc-200 bg-white/80 px-3 py-1 text-xs font-semibold text-zinc-700 shadow-sm backdrop-blur md:inline-flex dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-200">
          {hintText}
        </div>
      ) : null}
    </div>
  );
}
