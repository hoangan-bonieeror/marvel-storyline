"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Dictionary } from "@/i18n/dictionaries";

function split(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return { days: Math.floor(s / 86400), hours: Math.floor((s % 86400) / 3600), minutes: Math.floor((s % 3600) / 60), seconds: s % 60 };
}

export default function Countdown({ target, t }: { target: string; t: Dictionary["countdown"] }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    // Start ticking only in the browser, so the static HTML has no stale time.
    const tick = () => setNow(Date.now());
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);

  if (now === null) return <div className="h-24" />;
  const left = new Date(target).getTime() - now;
  if (left <= 0) {
    return <p className="font-display text-2xl uppercase text-gold">{t.released}</p>;
  }
  const parts = split(left);
  const cells: [number, string][] = [
    [parts.days, t.days],
    [parts.hours, t.hours],
    [parts.minutes, t.minutes],
    [parts.seconds, t.seconds],
  ];
  return (
    <div>
      <p className="mb-3 text-xs uppercase tracking-[0.3em] text-muted">{t.label}</p>
      <div className="flex gap-3">
        {cells.map(([value, label]) => (
          <div key={label} className="panel min-w-16 bg-ink-2 px-3 py-2 text-center">
            <div className="relative h-9 overflow-hidden font-display text-3xl font-bold tabular-nums">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={value}
                  className="block"
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "-100%" }}
                  transition={{ duration: 0.35 }}
                >
                  {String(value).padStart(2, "0")}
                </motion.span>
              </AnimatePresence>
            </div>
            <div className="text-[10px] uppercase tracking-widest text-muted">{label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
