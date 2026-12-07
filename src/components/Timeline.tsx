"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import type { Saga } from "@/data/sagas";
import type { Dictionary } from "@/i18n/dictionaries";

// One Saga rendered as a chapter: a title card, then each film as a "scene"
// that slides in from alternating sides while a line draws down the middle.
export default function Timeline({ saga, t }: { saga: Saga; t: Dictionary }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const line = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });
  const chapter = t.chapters[saga.id];

  return (
    <section id={saga.id} className="relative mx-auto max-w-5xl scroll-mt-20 px-4 py-20">
      <motion.div
        className="mb-16 text-center"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-20% 0px" }}
        transition={{ duration: 0.8 }}
      >
        <p className="text-xs uppercase tracking-[0.4em]" style={{ color: saga.accent }}>{chapter.years}</p>
        <h2 className="font-display text-5xl font-bold uppercase sm:text-7xl">{chapter.name}</h2>
        <p className="mx-auto mt-3 max-w-lg text-paper/70">{chapter.blurb}</p>
      </motion.div>

      <div ref={ref} className="relative">
        <div className="absolute bottom-0 left-4 top-0 w-px bg-white/10 md:left-1/2" />
        <motion.div
          className="absolute bottom-0 left-4 top-0 w-[3px] -translate-x-px origin-top md:left-1/2"
          style={{ scaleY: line, background: saga.accent, boxShadow: `0 0 16px ${saga.accent}` }}
        />

        <ol className="space-y-10">
          {saga.films.map((film, i) => {
            const left = i % 2 === 0;
            const showPhase = i === 0 || film.phase !== saga.films[i - 1].phase;
            return (
              <li key={film.slug} className="relative">
                {showPhase && (
                  <motion.div
                    className="relative z-10 mb-8 flex md:justify-center"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                  >
                    <span className="ml-8 bg-ink px-3 py-1 font-display text-sm uppercase tracking-[0.3em] md:ml-0" style={{ color: saga.accent, border: `1px solid ${saga.accent}` }}>
                      {t.storyline.phase} {film.phase}
                    </span>
                  </motion.div>
                )}
                <div className={`flex ${left ? "md:justify-start" : "md:justify-end"}`}>
                  <span
                    className="absolute left-4 top-6 z-10 h-3 w-3 -translate-x-1/2 rotate-45 md:left-1/2"
                    style={{ background: saga.accent }}
                  />
                  <motion.article
                    className="ml-10 w-full bg-ink-2 p-5 md:ml-0 md:w-[calc(50%-2.5rem)]"
                    style={{ borderLeft: `3px solid ${saga.accent}` }}
                    initial={{ opacity: 0, x: left ? -50 : 50, rotate: left ? -1.5 : 1.5 }}
                    whileInView={{ opacity: 1, x: 0, rotate: 0 }}
                    viewport={{ once: true, margin: "-10% 0px" }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <p className="font-display text-sm tracking-widest text-muted">{film.year}</p>
                    <h3 className="font-display text-2xl font-semibold uppercase leading-tight">{film.title}</h3>
                    <p className="mt-2 text-sm italic text-paper/50">{film.upcoming ? "18.12.2026" : t.storyline.soon}</p>
                  </motion.article>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
