import type { Metadata } from "next";
import { getDictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import PageIntro from "@/components/PageIntro";
import MultiverseExplorer from "@/components/multiverse/MultiverseExplorer";

export async function generateMetadata({ params }: PageProps<"/[lang]/multiverse">): Promise<Metadata> {
  const t = getDictionary((await params).lang as Locale);
  return { title: `${t.multiverse.title} | Marvel Storyline`, description: t.multiverse.lead };
}

export default async function MultiversePage({ params }: PageProps<"/[lang]/multiverse">) {
  const lang = (await params).lang as Locale;
  const t = getDictionary(lang);
  return (
    <>
      <PageIntro kicker={t.multiverse.kicker} title={t.multiverse.title} lead={t.multiverse.lead} />
      <MultiverseExplorer lang={lang} t={t} />
    </>
  );
}
