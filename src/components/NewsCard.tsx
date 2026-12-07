"use client";

import { useState } from "react";
import { motion } from "motion/react";

export type NewsItem = { lang: string; title: string; link: string; source: string; date: string; excerpt?: string; image?: string };

const PALETTES = [
  ["#e62429", "#7b5cff"],
  ["#f5b82e", "#e62429"],
  ["#7b5cff", "#3d7bff"],
  ["#37d67a", "#3d7bff"],
  ["#ff8a1f", "#7b5cff"],
];

function hash(s: string) {
  let h = 0;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0;
  return Math.abs(h);
}

// Original cover art for stories without a usable image: a comic burst in
// colours picked from the headline, with the outlet's initial.
function Cover({ item }: { item: NewsItem }) {
  const h = hash(item.title);
  const [a, b] = PALETTES[h % PALETTES.length];
  const angle = h % 360;
  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: `linear-gradient(${angle}deg, ${a}, ${b})` }}>
      <div className="halftone absolute inset-0 opacity-70 [mask-image:none]" />
      <motion.div
        className="absolute left-1/2 top-1/2 h-[180%] w-[180%] -translate-x-1/2 -translate-y-1/2"
        style={{ background: `repeating-conic-gradient(from ${angle}deg, rgba(255,255,255,.14) 0 6deg, transparent 6deg 18deg)` }}
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      />
      <span className="absolute inset-0 flex items-center justify-center font-display text-7xl font-bold text-white/90 drop-shadow-[4px_4px_0_rgba(0,0,0,.5)]">
        {item.source.charAt(0).toUpperCase()}
      </span>
    </div>
  );
}

export default function NewsCard({ item, locale, readLabel, featured = false, index = 0 }: { item: NewsItem; locale: string; readLabel: string; featured?: boolean; index?: number }) {
  const [broken, setBroken] = useState(false);
  const date = new Date(item.date).toLocaleDateString(locale === "vi" ? "vi-VN" : "en-US", { day: "numeric", month: "short", year: "numeric" });

  return (
    <motion.a
      href={item.link}
      target="_blank"
      rel="noopener noreferrer"
      className={`group flex flex-col overflow-hidden bg-ink-2 outline-red transition-[outline] hover:outline-2 ${featured ? "md:col-span-2 md:flex-row" : ""}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className={`relative shrink-0 overflow-hidden ${featured ? "aspect-video md:aspect-auto md:w-3/5" : "aspect-video"}`}>
        <div className="h-full w-full transition-transform duration-700 group-hover:scale-105">
          {item.image && !broken ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={item.image} alt="" loading="lazy" referrerPolicy="no-referrer" onError={() => setBroken(true)} className="h-full w-full object-cover" />
          ) : (
            <Cover item={item} />
          )}
        </div>
      </div>
      <div className={`flex flex-1 flex-col p-5 ${featured ? "md:p-8" : ""}`}>
        <p className="text-[11px] uppercase tracking-widest text-muted">
          <span className="text-gold">{item.source}</span> · {date}
        </p>
        <h3 className={`mt-2 font-display font-semibold leading-snug ${featured ? "text-2xl md:text-4xl" : "text-xl"}`}>{item.title}</h3>
        {item.excerpt && <p className="mt-2 line-clamp-3 text-sm text-paper/70">{item.excerpt}</p>}
        <p className="mt-auto pt-4 text-xs font-semibold uppercase tracking-wider text-red transition-transform group-hover:translate-x-1">{readLabel} ↗</p>
      </div>
    </motion.a>
  );
}
