"use client";

import { motion } from "motion/react";

// Original illustration: concentric "universe" rings that spin at different
// speeds, with sparks orbiting around a glowing core.
export default function MultiversePortal({ className }: { className?: string }) {
  const rings = [
    { r: 230, w: 1, dash: "2 10", dur: 90, color: "#f3eee6", op: 0.25 },
    { r: 195, w: 2, dash: "40 18", dur: 60, color: "#7b5cff", op: 0.6 },
    { r: 160, w: 1, dash: "1 6", dur: 45, color: "#f5b82e", op: 0.6 },
    { r: 125, w: 3, dash: "90 30 10 30", dur: 30, color: "#e62429", op: 0.75 },
    { r: 92, w: 1, dash: "4 4", dur: 20, color: "#f3eee6", op: 0.4 },
  ];
  return (
    <svg viewBox="-260 -260 520 520" className={className} aria-hidden>
      <defs>
        <radialGradient id="core" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="scale(110)">
          <stop offset="0" stopColor="#fff4d6" />
          <stop offset="0.25" stopColor="#f5b82e" stopOpacity="0.9" />
          <stop offset="0.6" stopColor="#e62429" stopOpacity="0.35" />
          <stop offset="1" stopColor="#7b5cff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <motion.circle
        r="110"
        fill="url(#core)"
        animate={{ scale: [1, 1.08, 1], opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      {rings.map((ring, i) => (
        <motion.circle
          key={ring.r}
          r={ring.r}
          fill="none"
          stroke={ring.color}
          strokeOpacity={ring.op}
          strokeWidth={ring.w}
          strokeDasharray={ring.dash}
          animate={{ rotate: i % 2 ? -360 : 360 }}
          transition={{ duration: ring.dur, repeat: Infinity, ease: "linear" }}
        />
      ))}
      {Array.from({ length: 10 }).map((_, i) => (
        <motion.g
          key={i}
          animate={{ rotate: 360 }}
          transition={{ duration: 12 + i * 3, repeat: Infinity, ease: "linear", delay: -i * 2 }}
        >
          <circle cx={120 + i * 11} cy="0" r={i % 3 === 0 ? 3 : 1.6} fill={i % 2 ? "#f5b82e" : "#f3eee6"} />
        </motion.g>
      ))}
    </svg>
  );
}
