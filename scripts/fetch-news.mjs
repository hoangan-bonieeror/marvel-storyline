// Fetches Marvel news from RSS feeds and writes src/data/news.json.
// Runs in GitHub Actions before each build. A feed that fails is skipped,
// and if every feed fails the previous file is kept.
import { writeFile } from "node:fs/promises";
import { XMLParser } from "fast-xml-parser";

const OUT = new URL("../src/data/news.json", import.meta.url);
const PUBLIC_OUT = new URL("../public/news.json", import.meta.url);
const MAX_PER_LANG = 30;
const MAX_AGE_DAYS = 21;

const FEEDS = [
  { lang: "en", source: "Google News", url: "https://news.google.com/rss/search?q=%22Marvel+Studios%22+OR+%22Avengers%3A+Secret+Wars%22+OR+%22Avengers%3A+Doomsday%22&hl=en-US&gl=US&ceid=US:en", filter: false },
  { lang: "en", source: "Den of Geek", url: "https://www.denofgeek.com/feed/", filter: true },
  { lang: "en", source: "Screen Rant", url: "https://screenrant.com/feed/", filter: true },
  { lang: "en", source: "CBR", url: "https://www.cbr.com/feed/", filter: true },
  { lang: "en", source: "Comicbook.com", url: "https://comicbook.com/feed/rss/", filter: true },
  { lang: "vi", source: "Google News", url: "https://news.google.com/rss/search?q=Marvel+OR+Avengers&hl=vi&gl=VN&ceid=VN:vi", filter: true },
];

const KEYWORDS = /marvel|avengers|doomsday|doctor doom|spider-man|x-men|mcu|fantastic four|thunderbolts|secret wars|wolverine|deadpool/i;

const parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: "@" });

const text = (v) => (typeof v === "string" ? v : v?.["#text"] ?? "");
const stripHtml = (s) =>
  s.replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;|&#8217;/g, "'").replace(/\s+/g, " ").trim();
const clip = (s, n) => (s.length > n ? s.slice(0, n).replace(/\s+\S*$/, "") + "…" : s);

function imageOf(item) {
  const media = item["media:content"] ?? item["media:thumbnail"];
  const m = Array.isArray(media) ? media[0] : media;
  if (m?.["@url"]) return m["@url"];
  if (item.enclosure?.["@url"] && /image/.test(item.enclosure["@type"] ?? "image")) return item.enclosure["@url"];
  const html = text(item["content:encoded"]) || text(item.description);
  return html.match(/<img[^>]+src="([^"]+)"/)?.[1];
}

async function get(url, tries = 3) {
  for (let i = 1; ; i++) {
    try {
      const res = await fetch(url, {
        headers: { "user-agent": "marvel-storyline-news-bot/1.0 (+https://github.com)" },
        signal: AbortSignal.timeout(20000),
      });
      if (res.ok) return res;
      if (i >= tries || res.status < 500) throw new Error(`HTTP ${res.status}`);
    } catch (err) {
      if (i >= tries) throw err;
    }
    await new Promise((r) => setTimeout(r, 3000 * i));
  }
}

async function readFeed(feed) {
  const res = await get(feed.url);
  const xml = parser.parse(await res.text());
  const raw = xml?.rss?.channel?.item ?? [];
  const items = Array.isArray(raw) ? raw : [raw];
  return items.map((item) => {
    let title = stripHtml(text(item.title));
    let source = feed.source;
    // Google News titles end with " - Outlet name"; use that as the source.
    if (feed.source === "Google News") {
      const outlet = text(item.source) || title.match(/ - ([^-]+)$/)?.[1];
      if (outlet) {
        source = outlet.trim();
        title = title.replace(/ - [^-]+$/, "");
      }
    }
    const isGoogle = feed.source === "Google News";
    const excerpt = isGoogle ? "" : clip(stripHtml(text(item.description)), 220);
    return {
      lang: feed.lang,
      title,
      link: text(item.link),
      source,
      date: new Date(text(item.pubDate) || Date.now()).toISOString(),
      excerpt,
      image: isGoogle ? undefined : imageOf(item),
      _filter: feed.filter,
    };
  });
}

const results = await Promise.allSettled(FEEDS.map(readFeed));
let all = [];
results.forEach((r, i) => {
  if (r.status === "fulfilled") {
    console.log(`ok   ${FEEDS[i].lang} ${FEEDS[i].source}: ${r.value.length} items`);
    all.push(...r.value);
  } else {
    console.warn(`skip ${FEEDS[i].lang} ${FEEDS[i].source}: ${r.reason?.message ?? r.reason}`);
  }
});

// The live site publishes the last good news.json. If a language got
// nothing this time (feed down), reuse that language's previous items.
const PREVIOUS_URL = process.env.PREVIOUS_NEWS_URL;
let previous = [];
if (PREVIOUS_URL) {
  try {
    previous = (await (await get(PREVIOUS_URL, 2)).json()).items ?? [];
    console.log(`previous: ${previous.length} items from live site`);
  } catch (err) {
    console.warn(`previous: unavailable (${err.message})`);
  }
}
for (const lang of ["en", "vi"]) {
  if (!all.some((it) => it.lang === lang)) {
    const old = previous.filter((it) => it.lang === lang);
    console.warn(`no fresh ${lang} items; reusing ${old.length} previous`);
    all.push(...old);
  }
}

if (all.length === 0) {
  console.warn("Nothing to write; keeping the existing news.json.");
  process.exit(0);
}

const cutoff = Date.now() - MAX_AGE_DAYS * 864e5;
const seen = new Set();
all = all
  .filter((it) => it.title && it.link && /^https?:/.test(it.link))
  .filter((it) => !it._filter || KEYWORDS.test(it.title + " " + it.excerpt))
  .filter((it) => new Date(it.date).getTime() >= cutoff)
  .sort((a, b) => b.date.localeCompare(a.date))
  .filter((it) => {
    const key = it.title.toLowerCase().replace(/\W+/g, "").slice(0, 60);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

const items = ["en", "vi"].flatMap((lang) =>
  all.filter((it) => it.lang === lang).slice(0, MAX_PER_LANG).map((it) => {
    const rest = { ...it };
    delete rest._filter;
    return rest;
  }),
);

const data = { updatedAt: new Date().toISOString(), items };
const json = JSON.stringify(data, null, 2) + "\n";
await writeFile(OUT, json);
// Also publish it with the site, so the next run can fall back on it.
await writeFile(PUBLIC_OUT, json);
console.log(`wrote ${items.length} items (en ${items.filter((i) => i.lang === "en").length}, vi ${items.filter((i) => i.lang === "vi").length})`);
