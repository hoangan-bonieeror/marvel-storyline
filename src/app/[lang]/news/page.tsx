import { getDictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import PageIntro from "@/components/PageIntro";
import Reveal from "@/components/Reveal";
import news from "@/data/news.json";

// news.json is refreshed by scripts/fetch-news (step 3) before each build.
type NewsItem = { title: string; link: string; source: string; date: string; excerpt?: string; image?: string };

export default async function NewsPage({ params }: PageProps<"/[lang]/news">) {
  const lang = (await params).lang as Locale;
  const t = getDictionary(lang);
  const items = news as NewsItem[];
  return (
    <>
      <PageIntro kicker={t.news.kicker} title={t.news.title} lead={t.news.lead} />
      <section className="mx-auto max-w-6xl px-4 pb-24">
        {items.length === 0 ? (
          <p className="border border-dashed border-white/20 p-10 text-center text-muted">{t.news.empty}</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-3">
            {items.map((it, i) => (
              <Reveal key={it.link} delay={(i % 3) * 0.08}>
                <a href={it.link} target="_blank" rel="noopener noreferrer" className="block h-full bg-ink-2 p-5 hover:outline hover:outline-red">
                  <p className="text-xs uppercase tracking-widest text-muted">{it.source}</p>
                  <h3 className="mt-2 font-display text-xl font-semibold">{it.title}</h3>
                  {it.excerpt && <p className="mt-2 text-sm text-paper/70">{it.excerpt}</p>}
                  <p className="mt-4 text-xs font-semibold uppercase text-red">{t.news.read} ↗</p>
                </a>
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
