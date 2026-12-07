import { getDictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import PageIntro from "@/components/PageIntro";
import StorylineView from "@/components/StorylineView";

export default async function StorylinePage({ params }: PageProps<"/[lang]/storyline">) {
  const lang = (await params).lang as Locale;
  const t = getDictionary(lang);
  return (
    <>
      <PageIntro kicker={t.storyline.kicker} title={t.storyline.title} lead={t.storyline.lead} />
      <StorylineView lang={lang} t={t} />
    </>
  );
}
