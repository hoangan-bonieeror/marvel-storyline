import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const origin = (process.env.SITE_ORIGIN ?? "http://localhost:3000") + (process.env.NEXT_PUBLIC_BASE_PATH ?? "");
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${origin}/sitemap.xml` };
}
