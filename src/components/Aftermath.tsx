"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Reveal from "./Reveal";
import type { Dictionary } from "@/i18n/dictionaries";

// Home-page briefing on where Avengers: Doomsday left things, as a
// "Battleworld file" hidden behind a spoiler seal until the visitor opens it.
export default function Aftermath({ t }: { t: Dictionary }) {
  const a = t.aftermath;
  const [open, setOpen] = useState(false);

  return (
    <section className="relative mx-auto max-w-6xl px-4 pb-28">
      <Reveal>
        <p className="text-xs uppercase tracking-[0.3em] text-red">{a.kicker}</p>
        <h2 className="mt-2 max-w-3xl font-display text-4xl font-bold uppercase sm:text-6xl">{a.title}</h2>
        <p className="mt-3 max-w-2xl text-paper/75">{a.lead}</p>
      </Reveal>

      <div className="relative mt-10 overflow-hidden border border-red/50 bg-gradient-to-br from-ink-2 via-ink to-red/10">
        {/* Slowly turning "Battleworld" rings behind the file. */}
        <motion.svg
          viewBox="0 0 200 200"
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 opacity-20"
          animate={{ rotate: 360 }}
          transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
          aria-hidden
        >
          <circle cx="100" cy="100" r="90" fill="none" stroke="#e62429" strokeDasharray="4 8" />
          <circle cx="100" cy="100" r="64" fill="none" stroke="#f5b82e" strokeDasharray="20 6" />
          <path d="M100 10 L100 190 M10 100 L190 100 M36 36 L164 164 M164 36 L36 164" stroke="#7b5cff" strokeWidth=".6" />
        </motion.svg>

        <AnimatePresence mode="wait" initial={false}>
          {!open ? (
            <motion.div
              key="sealed"
              className="relative flex min-h-64 flex-col items-center justify-center gap-4 p-10 text-center"
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.35 }}
            >
              <span className="-rotate-3 border-2 border-red px-4 py-1 font-display text-2xl font-bold uppercase tracking-widest text-red">
                {a.sealed}
              </span>
              <p className="max-w-md text-sm text-paper/75">{a.warning}</p>
              <button
                onClick={() => setOpen(true)}
                className="panel bg-paper px-5 py-2.5 font-display text-lg font-semibold uppercase tracking-wide text-ink transition-transform hover:-translate-y-0.5"
              >
                {a.open}
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="open"
              className="relative grid gap-8 p-6 sm:p-10 lg:grid-cols-3"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="lg:col-span-2">
                <h3 className="font-display text-2xl font-bold uppercase text-gold">{a.statusTitle}</h3>
                <ul className="mt-4 space-y-3">
                  {a.status.map((line, i) => (
                    <motion.li
                      key={line}
                      className="border-l-2 border-gold/70 bg-white/5 px-4 py-2 text-sm leading-relaxed text-paper/85"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 + i * 0.08 }}
                    >
                      {line}
                    </motion.li>
                  ))}
                </ul>

                <h3 className="mt-8 font-display text-2xl font-bold uppercase text-violet">{a.domainsTitle}</h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {a.domains.map((d, i) => (
                    <motion.div
                      key={d.name}
                      className="bg-ink-2 p-4"
                      style={{ clipPath: "polygon(0 0, 100% 0, 100% 85%, 92% 100%, 0 100%)" }}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.4 + i * 0.08 }}
                    >
                      <p className="font-display text-lg font-semibold uppercase">{d.name}</p>
                      <p className="mt-1 text-xs leading-relaxed text-paper/70">{d.text}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="space-y-8">
                <div>
                  <h3 className="font-display text-2xl font-bold uppercase text-red">{a.fallenTitle}</h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {a.fallen.map((name, i) => (
                      <motion.li
                        key={name}
                        className="border border-white/15 px-2 py-1 text-xs uppercase tracking-wider text-paper/70 line-through decoration-red decoration-2"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 + i * 0.05 }}
                      >
                        {name}
                      </motion.li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold uppercase">{a.questionsTitle}</h3>
                  <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-paper/80 marker:text-gold">
                    {a.questions.map((q) => (
                      <li key={q}>{q}</li>
                    ))}
                  </ol>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
