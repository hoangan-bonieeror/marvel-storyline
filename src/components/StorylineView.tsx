"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { sagas } from "@/data/sagas";
import Timeline from "./Timeline";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

export default function StorylineView({ lang, t }: { lang: Locale; t: Dictionary }) {
  const [mustOnly, setMustOnly] = useState(false);
  const options = [
    { value: false, label: t.storyline.filterAll },
    { value: true, label: t.storyline.filterMust },
  ];
  return (
    <>
      <div className="sticky top-16 z-40 mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4">
        <div className="flex border border-white/20 bg-ink/90 p-1 text-sm backdrop-blur">
          {options.map((o) => (
            <button
              key={String(o.value)}
              onClick={() => setMustOnly(o.value)}
              className={`relative px-3 py-1.5 transition-colors ${mustOnly === o.value ? "text-ink" : "text-muted hover:text-white"}`}
            >
              {mustOnly === o.value && (
                <motion.span layoutId="filter-pill" className="absolute inset-0 -z-10 bg-gold" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
              )}
              <span className="relative">{o.label}</span>
            </button>
          ))}
        </div>
        <nav className="flex gap-2 text-xs uppercase tracking-widest">
          {sagas.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="border border-white/20 bg-ink/90 px-3 py-2 backdrop-blur hover:text-gold" style={{ borderColor: s.accent }}>
              {t.chapters[s.id].name}
            </a>
          ))}
        </nav>
      </div>
      <p className="mx-auto mt-4 max-w-5xl px-4 text-xs italic text-muted">{t.storyline.spoiler}</p>
      {sagas.map((saga) => (
        <Timeline key={saga.id} saga={saga} lang={lang} t={t} mustOnly={mustOnly} />
      ))}
    </>
  );
}
