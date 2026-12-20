"use client";

import { motion } from "motion/react";
import { arcs, type Arc } from "@/data/comics";
import ComicArt from "./ComicArt";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

function Page({ arc, i, lang, t }: { arc: Arc; i: number; lang: Locale; t: Dictionary }) {
  const flip = i % 2 === 1;
  // Slanted comic-panel edges that mirror on alternate pages.
  const artClip = flip ? "polygon(6% 0, 100% 0, 100% 100%, 0 100%)" : "polygon(0 0, 100% 0, 94% 100%, 0 100%)";

  return (
    <section id={arc.slug} className="relative scroll-mt-28">
      <div className={`grid items-center gap-6 md:grid-cols-[1.15fr_1fr] ${flip ? "md:[&>*:first-child]:order-2" : ""}`}>
        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.92, rotate: flip ? 2 : -2 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="border-[3px] border-paper bg-ink shadow-[8px_8px_0_0_#e62429]" style={{ clipPath: artClip }}>
            <ComicArt motif={arc.motif} className="block aspect-[4/3] w-full" />
          </div>
          <motion.span
            className={`absolute -top-5 ${flip ? "-left-3" : "-right-3"} z-10 border-[3px] border-ink bg-gold px-3 py-1 font-display text-2xl font-bold italic text-ink shadow-[4px_4px_0_0_#07060b] sm:text-3xl`}
            initial={{ scale: 0, rotate: -25 }}
            whileInView={{ scale: 1, rotate: flip ? 6 : -6 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 260, damping: 12, delay: 0.35 }}
          >
            {arc.sfx}
          </motion.span>
          <span className="absolute bottom-3 left-4 bg-ink/80 px-2 py-0.5 font-display text-sm tracking-widest text-paper">
            #{String(i + 1).padStart(2, "0")} · {arc.year}
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: flip ? -40 : 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          {arc.essential && (
            <span className="mb-3 inline-block bg-red px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">{t.comics.essential}</span>
          )}
          <h2 className="font-display text-3xl font-bold uppercase leading-tight sm:text-4xl">{arc.title}</h2>
          <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-xs text-muted">
            <dt className="uppercase tracking-wider">{t.comics.issues}</dt>
            <dd className="text-paper/80">{arc.issues}</dd>
            <dt className="uppercase tracking-wider">{t.comics.creators}</dt>
            <dd className="text-paper/80">{arc.creators}</dd>
          </dl>
          {/* Narration box, styled like a comic caption. */}
          <p className="mt-4 border-2 border-ink bg-[#fff4d6] p-4 text-sm leading-relaxed text-ink shadow-[4px_4px_0_0_#f5b82e]">{arc.summary[lang]}</p>
          {/* Speech bubble with the Doomsday / Secret Wars connection. */}
          <div className="relative mt-5 rounded-2xl border-2 border-paper bg-ink-2 p-4 text-sm">
            <span className="absolute -top-2.5 left-6 h-4 w-4 rotate-45 border-l-2 border-t-2 border-paper bg-ink-2" />
            <span className="font-semibold uppercase tracking-wider text-red">{t.comics.why}: </span>
            <span className="text-paper/85">{arc.why[lang]}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default function ComicsView({ lang, t }: { lang: Locale; t: Dictionary }) {
  return (
    <>
      <div className="sticky top-14 z-40 border-y border-white/10 bg-ink/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center gap-3 overflow-x-auto px-4 py-2 [scrollbar-width:none]">
          <span className="shrink-0 text-[10px] uppercase tracking-[0.3em] text-gold">{t.comics.path}</span>
          {arcs.map((arc, i) => (
            <a
              key={arc.slug}
              href={`#${arc.slug}`}
              className={`shrink-0 border px-2 py-1 text-xs transition-colors hover:border-gold hover:text-gold ${arc.essential ? "border-red text-paper" : "border-white/15 text-muted"}`}
            >
              {String(i + 1).padStart(2, "0")} · {arc.year.slice(0, 4)}
            </a>
          ))}
        </div>
      </div>
      <div className="mx-auto max-w-6xl space-y-28 px-4 py-20">
        {arcs.map((arc, i) => (
          <Page key={arc.slug} arc={arc} i={i} lang={lang} t={t} />
        ))}
        <p className="text-center text-xs italic text-muted">{t.comics.note}</p>
      </div>
    </>
  );
}
