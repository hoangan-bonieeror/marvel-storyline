import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = (process.env.SITE_ORIGIN ?? "http://localhost:3000") + (process.env.NEXT_PUBLIC_BASE_PATH ?? "");
  const pages = ["", "storyline/", "multiverse/", "comics/", "news/"];
  return locales.flatMap((lang) =>
    pages.map((p) => ({
      url: `${origin}/${lang}/${p}`,
      changeFrequency: p === "news/" ? ("hourly" as const) : ("weekly" as const),
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, `${origin}/${l}/${p}`])) },
    })),
  );
}
