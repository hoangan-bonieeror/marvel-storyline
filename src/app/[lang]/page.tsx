import { getDictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import Hero from "@/components/Hero";
import Chapters from "@/components/Chapters";
import Teasers from "@/components/Teasers";
import Aftermath from "@/components/Aftermath";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const lang = (await params).lang as Locale;
  const t = getDictionary(lang);
  return (
    <>
      <Hero lang={lang} t={t} />
      <Chapters lang={lang} t={t} />
      <Aftermath t={t} />
      <Teasers lang={lang} t={t} />
    </>
  );
}
