"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import MultiversePortal from "./MultiversePortal";
import Countdown from "./Countdown";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { SECRET_WARS_RELEASE } from "@/data/sagas";

export default function Hero({ lang, t }: { lang: Locale; t: Dictionary }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // As the visitor scrolls away, the portal grows and the text drifts up.
  const portalScale = useTransform(scrollYProgress, [0, 1], [1, 1.9]);
  const portalOpacity = useTransform(scrollYProgress, [0, 0.8], [0.9, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -160]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section ref={ref} className="relative flex min-h-[100svh] items-center overflow-hidden pb-20 pt-24">
      <div className="halftone absolute inset-0" />
      <motion.div
        className="pointer-events-none absolute right-[-20%] top-1/2 w-[130vw] max-w-[900px] -translate-y-1/2 sm:right-[-10%] sm:w-[75vw]"
        style={{ scale: portalScale, opacity: portalOpacity }}
      >
        <MultiversePortal className="h-auto w-full" />
      </motion.div>

      <motion.div className="relative mx-auto w-full max-w-6xl px-4" style={{ y: textY, opacity: textOpacity }}>
        <motion.p
          className="mb-4 inline-block bg-red px-2 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-white"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          {t.hero.kicker}
        </motion.p>
        <h1 className="font-display text-[clamp(3.25rem,10vw,7rem)] font-bold uppercase leading-none">
          {t.hero.title.map((word, i) => (
            <span key={word + i} className="-mb-[0.12em] block overflow-hidden pt-[0.2em]">
              <motion.span
                className={`block whitespace-nowrap ${i === 1 ? "text-stroke" : ""} ${i === 2 ? "text-red" : ""}`}
                initial={{ y: "120%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.15 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p
          className="mt-6 max-w-lg text-base text-paper/80 sm:text-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {t.hero.lead}
        </motion.p>
        <motion.div
          className="mt-8 flex flex-col gap-8 sm:flex-row sm:items-end"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <Link
            href={`/${lang}/storyline/`}
            className="panel inline-block bg-paper px-6 py-3 font-display text-lg font-semibold uppercase tracking-wide text-ink transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
          >
            {t.hero.cta} →
          </Link>
          <Countdown target={SECRET_WARS_RELEASE} t={t.countdown} />
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-20 left-1/2 hidden -translate-x-1/2 text-[10px] sm:bottom-6 [@media(min-height:860px)]:block uppercase tracking-[0.4em] text-muted"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        {t.hero.scroll} ↓
      </motion.div>
    </section>
  );
}
