"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useSpring } from "motion/react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

type Item = { href: string; label: string };

function NavLinks({ items, pathname, home, pill }: { items: Item[]; pathname: string; home: string; pill: string }) {
  return (
    <>
      {items.map((it) => {
        const active = it.href === home ? pathname === home || pathname === home.slice(0, -1) : pathname.startsWith(it.href);
        return (
          <Link
            key={it.href}
            href={it.href}
            className={`relative whitespace-nowrap px-3 py-1.5 transition-colors ${active ? "text-white" : "text-muted hover:text-white"}`}
          >
            {active && (
              <motion.span
                layoutId={pill}
                className="absolute inset-0 -z-10 rounded bg-white/10"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            {it.label}
          </Link>
        );
      })}
    </>
  );
}

export default function SiteHeader({ lang, t }: { lang: Locale; t: Dictionary }) {
  const pathname = usePathname() ?? `/${lang}/`;
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  const other: Locale = lang === "vi" ? "en" : "vi";
  const switchHref = pathname.replace(new RegExp(`^/${lang}(?=/|$)`), `/${other}`);
  const home = `/${lang}/`;

  const items: Item[] = [
    { href: home, label: t.nav.home },
    { href: `/${lang}/storyline/`, label: t.nav.storyline },
    { href: `/${lang}/multiverse/`, label: t.nav.multiverse },
    { href: `/${lang}/comics/`, label: t.nav.comics },
    { href: `/${lang}/news/`, label: t.nav.news },
  ];

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/70 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center gap-2 px-4">
          <Link href={home} className="mr-auto flex items-center gap-2">
            <span className="bg-red px-2 py-0.5 font-display text-lg font-bold uppercase tracking-tight text-white">Marvel</span>
            <span className="font-display text-sm uppercase tracking-[0.3em] text-muted">Storyline</span>
          </Link>
          <nav className="hidden items-center gap-1 text-sm sm:flex">
            <NavLinks items={items} pathname={pathname} home={home} pill="nav-pill-top" />
          </nav>
          <Link
            href={switchHref}
            className="rounded border border-white/20 px-2 py-1 text-xs text-muted hover:border-gold hover:text-gold sm:ml-2"
          >
            {t.switchLang}
          </Link>
        </div>
        <motion.div className="h-0.5 origin-left bg-red" style={{ scaleX: progress }} />
      </header>
      {/* Mobile: app-style tab bar at the bottom. */}
      <nav className="fixed inset-x-0 bottom-0 z-50 flex justify-around border-t border-white/10 bg-ink/90 py-2 text-[11px] backdrop-blur-md *:px-2 sm:hidden">
        <NavLinks items={items} pathname={pathname} home={home} pill="nav-pill-bottom" />
      </nav>
    </>
  );
}
