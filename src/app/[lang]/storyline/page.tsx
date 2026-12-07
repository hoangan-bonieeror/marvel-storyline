import { getDictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import { sagas } from "@/data/sagas";
import PageIntro from "@/components/PageIntro";
import Timeline from "@/components/Timeline";

export default async function StorylinePage({ params }: PageProps<"/[lang]/storyline">) {
  const lang = (await params).lang as Locale;
  const t = getDictionary(lang);
  return (
    <>
      <PageIntro kicker={t.storyline.kicker} title={t.storyline.title} lead={t.storyline.lead} />
      {sagas.map((saga) => (
        <Timeline key={saga.id} saga={saga} t={t} />
      ))}
    </>
  );
}
