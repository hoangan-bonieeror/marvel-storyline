import Reveal from "./Reveal";

export default function PageIntro({ kicker, title, lead }: { kicker: string; title: string; lead: string }) {
  return (
    <section className="relative overflow-hidden px-4 pb-16 pt-32">
      <div className="halftone absolute inset-0" />
      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <p className="inline-block bg-red px-2 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-white">{kicker}</p>
          <h1 className="mt-4 font-display text-5xl font-bold uppercase sm:text-7xl">{title}</h1>
          <p className="mt-4 max-w-xl text-paper/75">{lead}</p>
        </Reveal>
      </div>
    </section>
  );
}
