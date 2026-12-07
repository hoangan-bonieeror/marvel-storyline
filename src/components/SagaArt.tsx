"use client";

import { motion } from "motion/react";

// Original motion illustrations for each Saga's chapter card.

export function InfinityArt({ className }: { className?: string }) {
  // Six gems on a gauntlet-like arc, lighting up one after another.
  const gems = ["#3d7bff", "#ffd23d", "#e62429", "#9b4dff", "#37d67a", "#ff8a1f"];
  return (
    <svg viewBox="0 0 300 200" className={className} aria-hidden>
      <motion.path
        d="M30 150 Q150 10 270 150"
        fill="none"
        stroke="#f5b82e"
        strokeWidth="2"
        strokeDasharray="4 6"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4 }}
      />
      {gems.map((c, i) => {
        const t = (i + 0.5) / gems.length;
        const x = (1 - t) * (1 - t) * 30 + 2 * (1 - t) * t * 150 + t * t * 270;
        const y = (1 - t) * (1 - t) * 150 + 2 * (1 - t) * t * 10 + t * t * 150;
        return (
          <motion.g key={c} initial={{ scale: 0, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.4 + i * 0.15, type: "spring" }} style={{ originX: `${x}px`, originY: `${y}px` }}>
            <motion.circle cx={x} cy={y} r="18" fill={c} opacity="0.25" animate={{ r: [16, 22, 16] }} transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.3 }} />
            <path d={`M${x} ${y - 11} L${x + 8} ${y} L${x} ${y + 11} L${x - 8} ${y} Z`} fill={c} stroke="#fff" strokeOpacity="0.6" />
          </motion.g>
        );
      })}
    </svg>
  );
}

export function MultiverseArt({ className }: { className?: string }) {
  // The same silhouette echoed into offset "variants", drifting apart.
  const variants = [
    { dx: -36, color: "#3d7bff" },
    { dx: -18, color: "#7b5cff" },
    { dx: 0, color: "#f3eee6" },
    { dx: 18, color: "#e62429" },
    { dx: 36, color: "#f5b82e" },
  ];
  return (
    <svg viewBox="0 0 300 200" className={className} aria-hidden>
      {variants.map((v, i) => (
        <motion.g
          key={v.dx}
          initial={{ x: 0, opacity: 0 }}
          whileInView={{ x: v.dx, opacity: i === 2 ? 1 : 0.55 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.2 + Math.abs(v.dx) / 60 }}
        >
          <motion.g animate={{ y: [0, i % 2 ? 4 : -4, 0] }} transition={{ duration: 3 + i * 0.4, repeat: Infinity }}>
            <circle cx="150" cy="58" r="22" fill="none" stroke={v.color} strokeWidth="2" />
            <path d="M110 180 Q115 100 150 92 Q185 100 190 180" fill="none" stroke={v.color} strokeWidth="2" />
          </motion.g>
        </motion.g>
      ))}
      <motion.path
        d="M20 30 L120 110 L90 120 L280 190"
        fill="none"
        stroke="#f3eee6"
        strokeOpacity="0.5"
        strokeWidth="1"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 1 }}
      />
    </svg>
  );
}
