"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { links, universes, type Medium, type Universe } from "@/data/universes";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { SceneApi } from "./scene";

const colors: Record<Medium, string> = { mcu: "#e62429", comics: "#f5b82e", animated: "#7b5cff" };
const mediums: Medium[] = ["mcu", "animated", "comics"];
const featured = ["earth-616-mcu", "earth-838", "earth-828", "earth-10005", "earth-616", "earth-1610"];

function hiddenCode(u: Universe) {
  return u.code.startsWith("Earth-") ? "Earth-????" : "???";
}

export default function MultiverseExplorer({ lang, t }: { lang: Locale; t: Dictionary }) {
  const m = t.multiverse;
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const apiRef = useRef<SceneApi | null>(null);
  const reduced = useReducedMotion() ?? false;

  const [selected, setSelected] = useState<string | null>(null);
  const [filter, setFilter] = useState<Medium | "all">("all");
  const [spoilers, setSpoilers] = useState(false);
  const [query, setQuery] = useState("");
  const [noGl, setNoGl] = useState(false);

  // Mirror UI state into refs so the scene can read it once it has loaded.
  const state = useRef({ selected, filter, spoilers });
  useEffect(() => {
    state.current = { selected, filter, spoilers };
  }, [selected, filter, spoilers]);

  const select = useCallback((id: string | null) => {
    setSelected(id);
    setQuery("");
    if (id) history.replaceState(null, "", `#${id}`);
  }, []);

  useEffect(() => {
    let cancelled = false;
    let api: SceneApi | null = null;
    (async () => {
      const mod = await import("./scene");
      if (cancelled || !canvasRef.current) return;
      if (!mod.webglAvailable()) {
        setNoGl(true);
        return;
      }
      api = mod.createScene(canvasRef.current, {
        universes,
        links,
        reducedMotion: reduced,
        onSelect: (id) => select(id),
        labelFor: (u, shown) => (u.spoiler && !shown ? hiddenCode(u) : u.code),
      });
      apiRef.current = api;
      const s = state.current;
      api.setSpoilers(s.spoilers);
      api.setFilter(s.filter);
      if (s.selected) api.select(s.selected);
    })();
    return () => {
      cancelled = true;
      api?.dispose();
      apiRef.current = null;
    };
  }, [reduced, select]);

  // Deep links: /multiverse/#earth-838 opens that universe.
  useEffect(() => {
    const fromHash = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      if (universes.some((u) => u.id === id)) setSelected(id);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  useEffect(() => apiRef.current?.select(selected), [selected]);
  useEffect(() => apiRef.current?.setFilter(filter), [filter]);
  useEffect(() => apiRef.current?.setSpoilers(spoilers), [spoilers]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const digits = q.replace(/^earth-?\s*/, "");
    return universes
      .filter((u) => spoilers || !u.spoiler)
      .map((u) => {
        const hero = u.heroes.find((h) => h.name.toLowerCase().includes(q));
        const hit =
          u.code.toLowerCase().includes(q) ||
          (digits && u.code.toLowerCase().replace("earth-", "").startsWith(digits)) ||
          u.name[lang].toLowerCase().includes(q) ||
          !!hero;
        return hit ? { u, hero } : null;
      })
      .filter((x): x is { u: Universe; hero: Universe["heroes"][number] | undefined } => !!x)
      .slice(0, 8);
  }, [query, lang, spoilers]);

  const current = selected ? universes.find((u) => u.id === selected) ?? null : null;
  const locked = !!current?.spoiler && !spoilers;
  const related = current
    ? links
        .filter((l) => (l.a === current.id || l.b === current.id) && (spoilers || !l.spoiler))
        .map((l) => ({ l, other: universes.find((u) => u.id === (l.a === current.id ? l.b : l.a))! }))
    : [];

  const openFromList = (id: string) => {
    if (filter !== "all" && universes.find((u) => u.id === id)?.medium !== filter) setFilter("all");
    select(id);
    stageRef.current?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  };

  return (
    <>
      {/* Theory */}
      <section className="mx-auto max-w-6xl px-4 pb-10">
        <h2 className="font-display text-2xl font-bold uppercase text-gold">{m.theoryTitle}</h2>
        <ol className="mt-4 grid gap-4 md:grid-cols-3">
          {m.theory.map((p, i) => (
            <motion.li
              key={i}
              className="relative border border-white/15 bg-ink-2/70 p-5 pt-7 text-sm leading-relaxed text-paper/85"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
            >
              <span className="absolute -top-4 left-4 bg-red px-2 font-display text-xl font-bold text-white">0{i + 1}</span>
              {p}
            </motion.li>
          ))}
        </ol>
      </section>

      {/* 3D stage */}
      <section ref={stageRef} className="relative scroll-mt-14 border-y border-white/10 bg-[radial-gradient(ellipse_at_center,#1a1430_0%,#07060b_70%)]">
        <div className="relative mx-auto max-w-[1400px] md:h-[calc(100svh-3.5rem)] md:min-h-[600px]">
          <div className="relative h-[62svh] min-h-[380px] md:absolute md:inset-0 md:h-auto">
            <div ref={canvasRef} className="isolate absolute inset-0 overflow-hidden" aria-label={m.title} role="img" />
            {noGl && <p className="absolute inset-0 grid place-items-center p-8 text-center text-muted">{m.noWebgl}</p>}

            {/* Search + filters */}
            <div className="absolute left-3 right-3 top-3 z-10 md:right-auto md:w-[340px]">
              <div className="relative z-20">
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && results[0]) select(results[0].u.id);
                  }}
                  placeholder={m.search}
                  aria-label={m.search}
                  className="w-full border border-white/20 bg-ink/80 px-3 py-2 text-sm text-paper placeholder:text-muted backdrop-blur-md focus:border-gold focus:outline-none"
                />
                {query && (
                  <ul className="absolute inset-x-0 top-full mt-1 max-h-72 overflow-auto border border-white/15 bg-ink/95 backdrop-blur-md">
                    {results.length === 0 && <li className="px-3 py-2 text-sm text-muted">{m.noResult}</li>}
                    {results.map(({ u, hero }) => (
                      <li key={u.id}>
                        <button
                          type="button"
                          onClick={() => openFromList(u.id)}
                          className="flex w-full items-baseline gap-2 px-3 py-2 text-left text-sm hover:bg-white/10"
                        >
                          <span className="font-display tracking-wider" style={{ color: colors[u.medium] }}>{u.code}</span>
                          <span className="truncate text-paper/80">{hero ? hero.name : u.name[lang]}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {(["all", ...mediums] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFilter(f)}
                    aria-pressed={filter === f}
                    className={`flex items-center gap-1.5 border px-2 py-1 text-[11px] uppercase tracking-wider backdrop-blur-md transition-colors ${filter === f ? "border-paper bg-paper text-ink" : "border-white/20 bg-ink/70 text-muted hover:text-paper"}`}
                  >
                    {f !== "all" && <span className="h-2 w-2 rounded-full" style={{ background: colors[f] }} />}
                    {m.filters[f]}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setSpoilers((s) => !s)}
                  aria-pressed={spoilers}
                  className={`border px-2 py-1 text-[11px] uppercase tracking-wider backdrop-blur-md transition-colors ${spoilers ? "border-red bg-red text-white" : "border-red/60 bg-ink/70 text-red hover:bg-red/20"}`}
                >
                  {spoilers ? m.spoilerHide : m.spoilerToggle}
                </button>
              </div>
            </div>

            <p className="pointer-events-none absolute bottom-3 left-3 right-3 text-[11px] uppercase tracking-[0.2em] text-muted md:right-auto">{m.hint}</p>
          </div>

          {/* Universe file */}
          <aside className="relative z-10 border-t border-white/10 bg-ink/90 p-5 md:absolute md:bottom-4 md:right-4 md:top-4 md:w-[380px] md:overflow-y-auto md:border md:border-white/15 md:bg-ink/75 md:backdrop-blur-md">
            <AnimatePresence mode="wait">
              {!current ? (
                <motion.div key="empty" className="md:mt-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <p className="text-sm text-muted">{m.pick}</p>
                  <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">{m.start}</p>
                  <ul className="mt-2 space-y-2">
                    {featured.map((id) => {
                      const u = universes.find((x) => x.id === id)!;
                      return (
                        <li key={id}>
                          <button type="button" onClick={() => select(id)} className="group flex w-full items-baseline gap-3 border border-white/10 px-3 py-2 text-left hover:border-paper">
                            <span className="font-display text-lg tracking-wider" style={{ color: colors[u.medium] }}>{u.code}</span>
                            <span className="truncate text-xs text-paper/75">{u.name[lang]}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </motion.div>
              ) : (
                <motion.article
                  key={current.id + String(locked)}
                  initial={{ opacity: 0, x: reduced ? 0 : 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: reduced ? 0 : -20 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-muted">
                      <span className="h-2 w-2 rounded-full" style={{ background: colors[current.medium] }} />
                      {m.medium[current.medium]}
                    </span>
                    <button type="button" onClick={() => select(null)} className="px-1 text-lg leading-none text-muted hover:text-paper" aria-label="×">
                      ×
                    </button>
                  </div>
                  <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight" style={{ color: colors[current.medium] }}>
                    {locked ? hiddenCode(current) : current.code}
                  </h2>
                  {locked ? (
                    <div className="mt-3 border border-red/50 bg-red/10 p-4 text-sm text-paper/85">
                      <p className="font-semibold uppercase tracking-wider text-red">{m.spoilerName}</p>
                      <p className="mt-1">{m.spoilerText}</p>
                      <button type="button" onClick={() => setSpoilers(true)} className="mt-3 bg-red px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-white">
                        {m.spoilerToggle}
                      </button>
                    </div>
                  ) : (
                    <>
                      <p className="font-display text-lg uppercase text-paper">{current.name[lang]}</p>
                      <p className="mt-3 text-sm leading-relaxed text-paper/85">{current.summary[lang]}</p>
                      <dl className="mt-4 space-y-2 text-xs">
                        <div>
                          <dt className="uppercase tracking-wider text-muted">{m.debut}</dt>
                          <dd className="text-paper/85">{current.debut}</dd>
                        </div>
                        <div>
                          <dt className="uppercase tracking-wider text-muted">{m.source}</dt>
                          <dd className="text-paper/85">{current.source[lang]}</dd>
                        </div>
                      </dl>
                      <h3 className="mt-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">{m.heroes}</h3>
                      {current.heroes.length === 0 ? (
                        <p className="mt-2 text-sm text-muted">{m.noHeroes}</p>
                      ) : (
                        <ul className="mt-2 space-y-2">
                          {current.heroes.map((h, i) => (
                            <motion.li
                              key={h.name}
                              className="border-l-2 pl-3"
                              style={{ borderColor: colors[current.medium] }}
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.1 + i * 0.05 }}
                            >
                              <p className="text-sm font-semibold text-paper">{h.name}</p>
                              <p className="text-xs text-paper/70">{h.note[lang]}</p>
                            </motion.li>
                          ))}
                        </ul>
                      )}
                      {related.length > 0 && (
                        <>
                          <h3 className="mt-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">{m.links}</h3>
                          <ul className="mt-2 space-y-1.5">
                            {related.map(({ l, other }) => (
                              <li key={other.id}>
                                <button type="button" onClick={() => select(other.id)} className="group w-full text-left text-xs">
                                  <span className="font-display text-sm tracking-wider group-hover:underline" style={{ color: colors[other.medium] }}>
                                    {other.spoiler && !spoilers ? hiddenCode(other) : other.code}
                                  </span>
                                  <span className="text-paper/70"> · {l.label[lang]}</span>
                                </button>
                              </li>
                            ))}
                          </ul>
                        </>
                      )}
                    </>
                  )}
                </motion.article>
              )}
            </AnimatePresence>
          </aside>
        </div>
      </section>

      {/* Directory: every universe as a plain, keyboard-friendly list. */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-display text-3xl font-bold uppercase">{m.index}</h2>
        <div className="mt-8 space-y-10">
          {mediums.map((md) => (
            <div key={md}>
              <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em]" style={{ color: colors[md] }}>
                <span className="h-2 w-2 rounded-full" style={{ background: colors[md] }} />
                {m.medium[md]}
              </h3>
              <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {universes
                  .filter((u) => u.medium === md)
                  .map((u) => {
                    const hide = u.spoiler && !spoilers;
                    return (
                      <li key={u.id}>
                        <button
                          type="button"
                          onClick={() => openFromList(u.id)}
                          className={`group block h-full w-full border bg-ink-2/60 p-4 text-left transition-colors hover:border-paper ${selected === u.id ? "border-paper" : "border-white/10"}`}
                        >
                          <span className="font-display text-xl tracking-wider" style={{ color: colors[u.medium] }}>
                            {hide ? hiddenCode(u) : u.code}
                          </span>
                          <span className="block text-sm text-paper/85">{hide ? m.spoilerName : u.name[lang]}</span>
                          {!hide && u.heroes.length > 0 && (
                            <span className="mt-1 block truncate text-xs text-muted">{u.heroes.map((h) => h.name).join(" · ")}</span>
                          )}
                        </button>
                      </li>
                    );
                  })}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-12 text-center text-xs italic text-muted">{m.note}</p>
      </section>
    </>
  );
}
