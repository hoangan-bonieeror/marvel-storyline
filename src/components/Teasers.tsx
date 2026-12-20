import Link from "next/link";
import Reveal from "./Reveal";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

export default function Teasers({ lang, t }: { lang: Locale; t: Dictionary }) {
  const items = [
    { href: `/${lang}/multiverse/`, title: t.teasers.multiverseTitle, text: t.teasers.multiverseText, tag: "3D!" },
    { href: `/${lang}/comics/`, title: t.teasers.comicsTitle, text: t.teasers.comicsText, tag: "POW!" },
    { href: `/${lang}/news/`, title: t.teasers.newsTitle, text: t.teasers.newsText, tag: "NEW!" },
  ];
  return (
    <section className="mx-auto grid max-w-6xl gap-8 px-4 pb-28 md:grid-cols-3">
      {items.map((it, i) => (
        <Reveal key={it.href} delay={i * 0.1}>
          <Link href={it.href} className="group relative block border border-white/15 bg-gradient-to-br from-ink-2 to-ink p-8 transition-colors hover:border-red">
            <span className="absolute -right-3 -top-4 rotate-6 bg-gold px-3 py-1 font-display text-xl font-bold text-ink transition-transform group-hover:rotate-[-4deg] group-hover:scale-110">
              {it.tag}
            </span>
            <h3 className="font-display text-3xl font-bold uppercase">{it.title}</h3>
            <p className="mt-2 text-paper/75">{it.text}</p>
            <p className="mt-5 text-sm font-semibold uppercase tracking-wider text-red">{t.teasers.more} →</p>
          </Link>
        </Reveal>
      ))}
    </section>
  );
}
