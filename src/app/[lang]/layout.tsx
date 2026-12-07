import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Oswald, Be_Vietnam_Pro } from "next/font/google";
import "../globals.css";
import { locales, isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import MotionProvider from "@/components/MotionProvider";

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "600", "700"],
});

const body = Be_Vietnam_Pro({
  variable: "--font-body",
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "600"],
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return {
    metadataBase: new URL(process.env.SITE_ORIGIN ?? "http://localhost:3000"),
    title: t.meta.title,
    description: t.meta.description,
    alternates: {
      canonical: `${base}/${lang}/`,
      languages: { vi: `${base}/vi/`, en: `${base}/en/` },
    },
    openGraph: {
      title: t.meta.title,
      description: t.meta.description,
      locale: lang === "vi" ? "vi_VN" : "en_US",
      type: "website",
      images: [{ url: `${base}/og.png`, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title: t.meta.title, description: t.meta.description, images: [`${base}/og.png`] },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <html lang={lang} className={`${oswald.variable} ${body.variable} antialiased`}>
      <body className="grain min-h-screen">
        <MotionProvider>
          <SiteHeader lang={lang} t={t} />
          <main>{children}</main>
          <SiteFooter t={t} />
        </MotionProvider>
      </body>
    </html>
  );
}
