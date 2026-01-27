"use client";

import { useEffect, useRef, useState } from "react";

import { siteConfig } from "@/lib/site";

type EvakuatorHeroVideoProps = {
  city: string;
  hours: string;
  phoneE164: string;
  whatsappUrl: string;
};

export function EvakuatorHeroVideo({ city, hours, phoneE164, whatsappUrl }: EvakuatorHeroVideoProps) {
  const [useReverse, setUseReverse] = useState(false);
  const videoARef = useRef<HTMLVideoElement | null>(null);
  const videoBRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const a = videoARef.current;
    const b = videoBRef.current;
    if (!a || !b) return;

    a.playbackRate = 0.85;
    b.playbackRate = 0.85;

    const safePlay = async (v: HTMLVideoElement) => {
      try {
        await v.play();
      } catch {
        return;
      }
    };

    const start = async () => {
      a.preload = "auto";
      b.preload = "auto";
      a.currentTime = 0;
      b.currentTime = 0;
      await safePlay(a);
      b.pause();
    };

    void start();
  }, []);

  useEffect(() => {
    const a = videoARef.current;
    const b = videoBRef.current;
    if (!a || !b) return;

    a.playbackRate = 0.85;
    b.playbackRate = 0.85;

    const safePlay = async (v: HTMLVideoElement) => {
      try {
        await v.play();
      } catch {
        return;
      }
    };

    const syncActive = async () => {
      if (useReverse) {
        a.pause();
        b.currentTime = 0;
        await safePlay(b);
      } else {
        b.pause();
        a.currentTime = 0;
        await safePlay(a);
      }
    };

    void syncActive();
  }, [useReverse]);

  return (
    <section className="relative isolate overflow-hidden min-h-[72svh] sm:min-h-[520px]">
      <div className="pointer-events-none absolute inset-0 z-0">
        <video
          ref={videoARef}
          className="hero-bg-video h-full w-full object-cover object-[50%_60%] opacity-95 blur-[0.25px] sm:object-center"
          autoPlay
          muted
          playsInline
          preload="auto"
          poster="/evakyator.jpg"
          style={{ opacity: useReverse ? 0 : 1 }}
          onEnded={() => setUseReverse(true)}
        >
          <source src="/evakuator-a.mp4" type="video/mp4" />
        </video>
        <video
          ref={videoBRef}
          className="hero-bg-video h-full w-full object-cover object-[50%_60%] opacity-95 blur-[0.25px] sm:object-center"
          autoPlay
          muted
          playsInline
          preload="auto"
          poster="/evakyator.jpg"
          style={{ opacity: useReverse ? 1 : 0 }}
          onEnded={() => setUseReverse(false)}
        >
          <source src="/evakuator-b.mp4" type="video/mp4" />
        </video>

        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(245,158,11,0.20),transparent_58%),radial-gradient(circle_at_75%_70%,rgba(249,115,22,0.16),transparent_58%)]" />
        <div className="pointer-events-none absolute inset-0 backdrop-blur-[2px] bg-white/10 dark:bg-zinc-950/35" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-white/20 dark:via-zinc-950/25 dark:to-zinc-950/55" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-zinc-950/55 via-zinc-950/15 to-transparent dark:from-zinc-950/70 dark:via-zinc-950/25" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-10 sm:py-14">
        <div className="max-w-2xl rounded-3xl border border-white/10 bg-zinc-950/25 p-5 backdrop-blur-sm sm:border-transparent sm:bg-transparent sm:p-0">
          <div className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-white backdrop-blur-sm dark:border-white/10 dark:bg-white/5">
            Быстрый выезд
          </div>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Эвакуатор в {city}
          </h1>
          <p className="mt-4 text-base leading-7 text-zinc-100">
            Аккуратно погрузим и доставим авто. Оперативная подача и понятная стоимость.
          </p>

          <div className="mt-6 grid gap-3 sm:flex sm:flex-row">
            <a
              href={`tel:${phoneE164}`}
              className="inline-flex min-h-12 w-full flex-col items-center justify-center rounded-xl bg-white px-6 py-2 text-sm font-semibold leading-tight text-zinc-950 transition-colors hover:bg-zinc-200 sm:w-auto"
            >
              <span>Заказать эвакуатор</span>
              <span className="whitespace-nowrap text-[11px] font-semibold tabular-nums tracking-tight text-zinc-600">
                {siteConfig.phoneDisplay}
              </span>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 w-full items-center justify-center rounded-xl border border-white/20 bg-white/10 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/15 sm:w-auto"
            >
              WhatsApp
            </a>
          </div>

          <div className="mt-6 text-sm text-zinc-100/90">
            {city}. Работаем {hours}. Подача по возможности от 15 минут.
          </div>
        </div>
      </div>
    </section>
  );
}
