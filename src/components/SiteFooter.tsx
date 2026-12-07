import type { Dictionary } from "@/i18n/dictionaries";

export default function SiteFooter({ t }: { t: Dictionary }) {
  return (
    <footer className="border-t border-white/10 px-4 pb-24 pt-10 text-center sm:pb-10 text-xs text-muted">
      <p className="mx-auto max-w-xl">{t.footer.note}</p>
    </footer>
  );
}
