"use client";

import { useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import type { Film, Saga } from "@/data/sagas";
import { recaps } from "@/data/recaps";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

// Text that reveals a recent film's ending stays blurred until the visitor taps it.
function SpoilerGate({ children, t }: { children: ReactNode; t: Dictionary }) {
  const [open, setOpen] = useState(false);
  if (open) {
    return (
      <motion.div initial={{ opacity: 0, filter: "blur(8px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} transition={{ duration: 0.5 }}>
        {children}
      </motion.div>
    );
  }
  return (
    <div className="relative mt-2">
      <div aria-hidden className="pointer-events-none select-none blur-sm">
        {children}
      </div>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-ink/60 p-3 text-center">
        <p className="text-xs text-paper/80">{t.storyline.spoilerHidden}</p>
        <button
          onClick={() => setOpen(true)}
          className="bg-red px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-white transition-transform hover:scale-105"
        >
          {t.storyline.reveal}
        </button>
      </div>
    </div>
  );
}

function Scene({ film, i, saga, lang, t }: { film: Film; i: number; saga: Saga; lang: Locale; t: Dictionary }) {
  const recap = recaps[film.slug];
  const left = i % 2 === 0;

  if (film.upcoming) {
    // The finale: Avengers: Secret Wars gets a full-width glowing card.
    return (
      <motion.article
        className="relative z-10 mx-auto ml-10 overflow-hidden border-2 border-red bg-gradient-to-br from-red/30 via-ink-2 to-violet/20 p-8 text-center md:ml-auto md:max-w-2xl"
        initial={{ opacity: 0, scale: 0.85 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.div
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(circle at 50% 0%, rgba(230,36,41,.45), transparent 60%)" }}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
        <p className="relative text-xs uppercase tracking-[0.4em] text-gold">{t.storyline.finale}</p>
        <h3 className="relative mt-2 font-display text-4xl font-bold uppercase sm:text-5xl">{film.title}</h3>
        <p className="relative mt-1 font-display text-sm tracking-widest text-red">{t.storyline.inTheaters}</p>
        {recap && <p className="relative mt-4 text-paper/85">{recap[lang]}</p>}
      </motion.article>
    );
  }

  const body = (
    <>
      <p className="mt-2 text-sm leading-relaxed text-paper/80">{recap ? recap[lang] : t.storyline.soon}</p>
      {recap?.doom && (
        <p className="mt-3 border-l-2 border-red bg-red/10 px-3 py-2 text-xs leading-relaxed text-paper/85">
          <span className="mr-1 font-semibold uppercase tracking-wider text-red">{t.storyline.doomLink}:</span>
          {recap.doom[lang]}
        </p>
      )}
    </>
  );

  return (
    <div className={`flex ${left ? "md:justify-start" : "md:justify-end"}`}>
      <span className="absolute left-4 top-6 z-10 h-3 w-3 -translate-x-1/2 rotate-45 md:left-1/2" style={{ background: saga.accent }} />
      <motion.article
        className="group relative ml-10 w-full bg-ink-2 p-5 md:ml-0 md:w-[calc(50%-2.5rem)]"
        style={{ borderLeft: `3px solid ${saga.accent}` }}
        initial={{ opacity: 0, x: left ? -50 : 50, rotate: left ? -1.5 : 1.5 }}
        whileInView={{ opacity: 1, x: 0, rotate: 0 }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex items-start justify-between gap-3">
          <p className="font-display text-sm tracking-widest text-muted">{film.year}</p>
          {recap?.mustWatch && (
            <span className="shrink-0 -rotate-2 bg-gold px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-ink">
              {t.storyline.mustWatch}
            </span>
          )}
        </div>
        <h3 className="font-display text-2xl font-semibold uppercase leading-tight">{film.title}</h3>
        {recap?.spoiler ? (
          <SpoilerGate t={t}>{body}</SpoilerGate>
        ) : (
          body
        )}
      </motion.article>
    </div>
  );
}

// One Saga rendered as a chapter: a title card, then each film as a "scene"
// that slides in from alternating sides while a line draws down the middle.
export default function Timeline({ saga, lang, t, mustOnly }: { saga: Saga; lang: Locale; t: Dictionary; mustOnly: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const line = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });
  const chapter = t.chapters[saga.id];
  const films = mustOnly ? saga.films.filter((f) => f.upcoming || recaps[f.slug]?.mustWatch) : saga.films;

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
          className="absolute bottom-0 left-4 top-0 w-[3px] origin-top -translate-x-px md:left-1/2"
          style={{ scaleY: line, background: saga.accent, boxShadow: `0 0 16px ${saga.accent}` }}
        />
        <ol className="space-y-10">
          <AnimatePresence initial={false}>
            {films.map((film, i) => {
              const showPhase = i === 0 || film.phase !== films[i - 1].phase;
              return (
                <motion.li
                  key={film.slug}
                  layout
                  className="relative"
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {showPhase && (
                    <div className="relative z-10 mb-8 flex md:justify-center">
                      <span
                        className="ml-8 bg-ink px-3 py-1 font-display text-sm uppercase tracking-[0.3em] md:ml-0"
                        style={{ color: saga.accent, border: `1px solid ${saga.accent}` }}
                      >
                        {t.storyline.phase} {film.phase}
                      </span>
                    </div>
                  )}
                  <Scene film={film} i={i} saga={saga} lang={lang} t={t} />
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ol>
      </div>
    </section>
  );
}
