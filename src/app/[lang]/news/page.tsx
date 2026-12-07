import { getDictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import PageIntro from "@/components/PageIntro";
import NewsCard, { type NewsItem } from "@/components/NewsCard";
import news from "@/data/news.json";

// news.json is refreshed by scripts/fetch-news.mjs in GitHub Actions before each build.
const data = news as { updatedAt: string | null; items: NewsItem[] };

function Grid({ items, lang, read }: { items: NewsItem[]; lang: Locale; read: string }) {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {items.map((it, i) => (
        <NewsCard key={it.link} item={it} locale={lang} readLabel={read} featured={i === 0} index={i} />
      ))}
    </div>
  );
}

export default async function NewsPage({ params }: PageProps<"/[lang]/news">) {
  const lang = (await params).lang as Locale;
  const t = getDictionary(lang);
  const local = data.items.filter((it) => it.lang === lang);
  const international = lang === "vi" ? data.items.filter((it) => it.lang === "en") : [];
  const updated = data.updatedAt
    ? new Date(data.updatedAt).toLocaleString(lang === "vi" ? "vi-VN" : "en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Ho_Chi_Minh" })
    : null;

  return (
    <>
      <PageIntro kicker={t.news.kicker} title={t.news.title} lead={t.news.lead} />
      <section className="mx-auto max-w-6xl px-4 pb-24">
        {updated && <p className="mb-6 text-xs uppercase tracking-widest text-muted">{t.news.updated}: {updated} (GMT+7)</p>}
        {local.length + international.length === 0 ? (
          <p className="border border-dashed border-white/20 p-10 text-center text-muted">{t.news.empty}</p>
        ) : (
          <div className="space-y-16">
            {local.length > 0 && <Grid items={local} lang={lang} read={t.news.read} />}
            {international.length > 0 && (
              <div>
                <h2 className="mb-6 font-display text-3xl font-bold uppercase">{t.news.international}</h2>
                <Grid items={international} lang={lang} read={t.news.read} />
              </div>
            )}
          </div>
        )}
      </section>
    </>
  );
}
