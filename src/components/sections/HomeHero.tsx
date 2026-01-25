"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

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
  const [useReverse, setUseReverse] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const videoARef = useRef<HTMLVideoElement | null>(null);
  const videoBRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const onChange = () => setIsMobile(mq.matches);
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const a = videoARef.current;
    const b = videoBRef.current;
    if (!a || !b) return;

    let mounted = true;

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

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    const a = videoARef.current;
    const b = videoBRef.current;
    if (!a || !b) return;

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
          key={isMobile ? "mobile-a" : "desktop-a"}
          ref={videoARef}
          className="hero-bg-video h-full w-full object-cover object-[50%_60%] opacity-95 blur-[0.25px] sm:object-center"
          autoPlay
          muted
          playsInline
          preload="auto"
          poster="/hero.png"
          style={{ opacity: useReverse ? 0 : 1 }}
          onEnded={() => setUseReverse(true)}
        >
          <source src={isMobile ? "/mobile.mp4" : "/grok-video.mp4"} type="video/mp4" />
        </video>
        <video
          key={isMobile ? "mobile-b" : "desktop-b"}
          ref={videoBRef}
          className="hero-bg-video h-full w-full object-cover object-[50%_60%] opacity-95 blur-[0.25px] sm:object-center"
          autoPlay
          muted
          playsInline
          preload="auto"
          poster="/hero.png"
          style={{ opacity: useReverse ? 1 : 0 }}
          onEnded={() => setUseReverse(false)}
        >
          <source src={isMobile ? "/mobile_reverse.mp4" : "/reverse.mp4"} type="video/mp4" />
        </video>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(245,158,11,0.20),transparent_58%),radial-gradient(circle_at_75%_70%,rgba(249,115,22,0.16),transparent_58%)]" />
        <div className="pointer-events-none absolute inset-0 backdrop-blur-[2px] bg-white/10 dark:bg-zinc-950/35" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-white/20 dark:via-zinc-950/15 dark:to-zinc-950/35" />
      </div>

      <div className="pointer-events-none absolute -top-24 right-[-10%] z-0 h-72 w-72 rounded-full bg-amber-300/25 blur-3xl dark:bg-amber-500/10" />
      <div className="pointer-events-none absolute -bottom-24 left-[-10%] z-0 h-72 w-72 rounded-full bg-orange-300/25 blur-3xl dark:bg-orange-500/10" />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:py-18 lg:grid-cols-2">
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
          <p className="mt-4 text-base leading-7 text-white/90">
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

          <div className="mt-6 text-sm text-white/80">
            Экстренные случаи решаем максимально быстро — главное, чтобы ты сразу дал локацию и
            коротко описал проблему.
          </div>
        </div>

        <div className="group relative overflow-hidden rounded-3xl border border-amber-200/60 bg-white shadow-[0_0_0_1px_rgba(245,158,11,0.25),0_20px_60px_rgba(245,158,11,0.18)] dark:border-amber-500/20 dark:bg-zinc-950">
          <div className="absolute inset-0">
            <Image
              src="/hero.png"
              alt="Мастер помогает на месте"
              fill
              priority
              className="object-cover opacity-90 transition-transform duration-700 ease-out group-hover:scale-[1.06]"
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
