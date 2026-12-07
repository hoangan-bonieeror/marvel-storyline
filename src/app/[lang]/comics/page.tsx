import { getDictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import PageIntro from "@/components/PageIntro";
import ComicsView from "@/components/ComicsView";

export default async function ComicsPage({ params }: PageProps<"/[lang]/comics">) {
  const lang = (await params).lang as Locale;
  const t = getDictionary(lang);
  return (
    <>
      <PageIntro kicker={t.comics.kicker} title={t.comics.title} lead={t.comics.lead} />
      <ComicsView lang={lang} t={t} />
    </>
  );
}
