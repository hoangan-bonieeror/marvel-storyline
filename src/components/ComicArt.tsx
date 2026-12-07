"use client";

import { motion } from "motion/react";
import type { Motif } from "@/data/comics";

// Original, stylised panel art. Each motif is a simple vector scene with a
// looping animation; none of it reproduces real comic artwork.

const BG: Record<Motif, [string, string]> = {
  mask: ["#1f3b2a", "#0b1410"],
  battleworld: ["#3b1f5c", "#0d0718"],
  crown: ["#4a3510", "#120c03"],
  armor: ["#5a1414", "#160505"],
  incursion: ["#162a5c", "#05091a"],
  flame: ["#5c2a0f", "#170903"],
  hex: ["#12423f", "#031110"],
  scarlet: ["#5c0f2e", "#17030b"],
};

function Rays({ color }: { color: string }) {
  return (
    <motion.g animate={{ rotate: 360 }} transition={{ duration: 80, repeat: Infinity, ease: "linear" }}>
      {Array.from({ length: 18 }).map((_, i) => (
        <path key={i} d="M0 0 L-14 -260 L14 -260 Z" fill={color} opacity="0.08" transform={`rotate(${i * 20})`} />
      ))}
    </motion.g>
  );
}

function Mask() {
  return (
    <g>
      {/* hood */}
      <path d="M-95 120 Q-110 -40 0 -105 Q110 -40 95 120 Z" fill="#1d5a36" />
      {/* metal face plate */}
      <path d="M-58 95 L-62 -40 Q0 -78 62 -40 L58 95 Q0 120 -58 95 Z" fill="#9aa3a8" stroke="#e6ebee" strokeWidth="2" />
      <rect x="-50" y="-18" width="40" height="12" rx="3" fill="#111" />
      <rect x="10" y="-18" width="40" height="12" rx="3" fill="#111" />
      <motion.rect x="-44" y="-15" width="10" height="6" fill="#37d67a" animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 2, repeat: Infinity }} />
      <motion.rect x="34" y="-15" width="10" height="6" fill="#37d67a" animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 2, repeat: Infinity }} />
      <path d="M-8 0 L-8 40 L8 40 L8 0" fill="none" stroke="#5d666b" strokeWidth="3" />
      <rect x="-30" y="55" width="60" height="8" rx="2" fill="#111" />
      {[-24, -12, 0, 12, 24].map((x) => (
        <line key={x} x1={x} y1="64" x2={x} y2="92" stroke="#5d666b" strokeWidth="2" />
      ))}
    </g>
  );
}

function Battleworld() {
  const tiles = ["#e62429", "#f5b82e", "#7b5cff", "#37d67a", "#3d7bff", "#ff8a1f"];
  return (
    <g>
      <motion.g animate={{ rotate: 360 }} transition={{ duration: 50, repeat: Infinity, ease: "linear" }}>
        <circle r="95" fill="#222" />
        {tiles.map((c, i) => (
          <path key={c} d={`M0 0 L${95 * Math.cos((i * Math.PI) / 3)} ${95 * Math.sin((i * Math.PI) / 3)} A95 95 0 0 1 ${95 * Math.cos(((i + 1) * Math.PI) / 3)} ${95 * Math.sin(((i + 1) * Math.PI) / 3)} Z`} fill={c} opacity="0.75" stroke="#000" strokeWidth="3" />
        ))}
        <circle r="95" fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="2" />
      </motion.g>
      <motion.circle r="120" fill="none" stroke="#f5b82e" strokeDasharray="3 9" animate={{ rotate: -360 }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }} />
    </g>
  );
}

function Crown() {
  return (
    <motion.g animate={{ y: [0, -8, 0] }} transition={{ duration: 3, repeat: Infinity }}>
      <path d="M-90 40 L-90 -40 L-45 0 L0 -70 L45 0 L90 -40 L90 40 Z" fill="#f5b82e" stroke="#fff4d6" strokeWidth="3" />
      <rect x="-90" y="40" width="180" height="26" fill="#c98f12" />
      {[-60, 0, 60].map((x, i) => (
        <motion.circle key={x} cx={x} cy="53" r="8" fill={["#e62429", "#37d67a", "#3d7bff"][i]} animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.3 }} />
      ))}
    </motion.g>
  );
}

function Armor() {
  return (
    <g>
      <path d="M-70 -80 Q0 -120 70 -80 L80 30 Q40 100 0 105 Q-40 100 -80 30 Z" fill="#b3261e" stroke="#f5b82e" strokeWidth="4" />
      <motion.path d="M-50 -20 L-10 -12 L-12 0 L-52 -6 Z" fill="#9ff3ff" animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 1.8, repeat: Infinity }} />
      <motion.path d="M50 -20 L10 -12 L12 0 L52 -6 Z" fill="#9ff3ff" animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 1.8, repeat: Infinity }} />
      <path d="M-40 40 L40 40 L30 70 L-30 70 Z" fill="#f5b82e" />
    </g>
  );
}

function Incursion() {
  return (
    <g>
      <motion.g animate={{ x: [-70, -40, -70] }} transition={{ duration: 4, repeat: Infinity }}>
        <circle r="80" fill="#3d7bff" opacity="0.8" />
        <circle r="80" fill="none" stroke="#fff" strokeOpacity="0.6" />
      </motion.g>
      <motion.g animate={{ x: [70, 40, 70] }} transition={{ duration: 4, repeat: Infinity }}>
        <circle r="80" fill="#e62429" opacity="0.8" />
        <circle r="80" fill="none" stroke="#fff" strokeOpacity="0.6" />
      </motion.g>
      <motion.path d="M0 -110 L12 -30 L-10 10 L14 60 L0 110" fill="none" stroke="#fff4d6" strokeWidth="4" animate={{ opacity: [0, 1, 0] }} transition={{ duration: 4, repeat: Infinity }} />
    </g>
  );
}

function Flame() {
  return (
    <g>
      {[0, 1, 2].map((i) => (
        <motion.path
          key={i}
          d="M0 110 Q-80 40 -30 -40 Q-20 0 0 10 Q10 -60 0 -120 Q90 -40 60 40 Q50 80 0 110 Z"
          fill={["#e62429", "#ff8a1f", "#f5b82e"][i]}
          transform={`scale(${1 - i * 0.25})`}
          animate={{ scaleY: [1 - i * 0.25, 1.08 - i * 0.25, 1 - i * 0.25] }}
          transition={{ duration: 1.2 + i * 0.3, repeat: Infinity }}
        />
      ))}
    </g>
  );
}

function Hex() {
  return (
    <motion.g animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }}>
      <circle r="100" fill="none" stroke="#37d67a" strokeWidth="3" />
      <circle r="78" fill="none" stroke="#37d67a" strokeWidth="1" strokeDasharray="6 6" />
      <path d="M0 -100 L86.6 50 L-86.6 50 Z M0 100 L86.6 -50 L-86.6 -50 Z" fill="none" stroke="#9ff3c4" strokeWidth="2" />
      <motion.circle r="20" fill="#37d67a" animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 2, repeat: Infinity }} />
    </motion.g>
  );
}

function Scarlet() {
  return (
    <g>
      {[0, 1, 2, 3].map((i) => (
        <motion.path
          key={i}
          d="M-110 0 C-60 -80 60 80 110 0"
          fill="none"
          stroke="#ff3d7f"
          strokeWidth={4 - i * 0.7}
          opacity={1 - i * 0.2}
          transform={`rotate(${i * 45})`}
          animate={{ pathLength: [0.2, 1, 0.2] }}
          transition={{ duration: 3, repeat: Infinity, delay: i * 0.4 }}
        />
      ))}
      <circle r="18" fill="#ff3d7f" />
    </g>
  );
}

const SCENES: Record<Motif, () => React.ReactElement> = {
  mask: Mask,
  battleworld: Battleworld,
  crown: Crown,
  armor: Armor,
  incursion: Incursion,
  flame: Flame,
  hex: Hex,
  scarlet: Scarlet,
};

export default function ComicArt({ motif, className }: { motif: Motif; className?: string }) {
  const [a, b] = BG[motif];
  const Scene = SCENES[motif];
  return (
    <svg viewBox="-200 -150 400 300" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <radialGradient id={`bg-${motif}`}>
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </radialGradient>
        <pattern id="dots" width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="4" r="1.3" fill="#fff" opacity="0.12" />
        </pattern>
      </defs>
      <rect x="-200" y="-150" width="400" height="300" fill={`url(#bg-${motif})`} />
      <rect x="-200" y="-150" width="400" height="300" fill="url(#dots)" />
      <Rays color="#ffffff" />
      <g transform="scale(0.9)">
        <Scene />
      </g>
    </svg>
  );
}
