import Link from "next/link";
import Reveal from "./Reveal";
import { InfinityArt, MultiverseArt } from "./SagaArt";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

export default function Chapters({ lang, t }: { lang: Locale; t: Dictionary }) {
  const cards = [
    { id: "infinity", n: "01", data: t.chapters.infinity, Art: InfinityArt, accent: "text-gold", from: -60 },
    { id: "multiverse", n: "02", data: t.chapters.multiverse, Art: MultiverseArt, accent: "text-violet", from: 60 },
  ] as const;

  return (
    <section className="relative mx-auto max-w-6xl px-4 py-28">
      <Reveal>
        <p className="text-xs uppercase tracking-[0.3em] text-red">{t.chapters.kicker}</p>
        <h2 className="mt-2 max-w-2xl font-display text-4xl font-bold uppercase sm:text-6xl">{t.chapters.title}</h2>
      </Reveal>
      <div className="mt-14 grid gap-10 md:grid-cols-2">
        {cards.map(({ id, n, data, Art, accent, from }, i) => (
          <Reveal key={id} x={from} y={0} delay={i * 0.15}>
            <Link
              href={`/${lang}/storyline/#${id}`}
              className="panel group relative block overflow-hidden bg-ink-2 p-6 transition-transform hover:-translate-y-1"
            >
              <span className="text-stroke absolute -right-2 -top-6 font-display text-[9rem] font-bold leading-none opacity-30">{n}</span>
              <Art className="relative h-44 w-full" />
              <p className={`mt-4 text-xs uppercase tracking-[0.3em] ${accent}`}>{data.years}</p>
              <h3 className="font-display text-3xl font-bold uppercase">{data.name}</h3>
              <p className="mt-2 text-paper/75">{data.blurb}</p>
              <p className="mt-5 text-sm font-semibold uppercase tracking-wider text-red transition-transform group-hover:translate-x-1">
                {t.chapters.open} →
              </p>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
