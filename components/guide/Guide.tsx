"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUp, Database, Sparkles } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { progress } from "@/lib/progress";
import { search, suggestions } from "@/lib/knowledge";
import { HornMark } from "@/components/art/Ornament";

type Msg =
  | { role: "user"; text: string }
  | { role: "guide"; mode: "ai" | "offline"; text: string | null; sources: { title: string; href: string }[] };

export function Guide() {
  const { t, tr, lang } = useI18n();
  const [ai, setAi] = useState(false);
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState(false);
  const [log, setLog] = useState<Msg[]>([]);
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch("/api/guide")
      .then((r) => r.json())
      .then((d: { ai?: boolean }) => setAi(Boolean(d.ai)))
      .catch(() => setAi(false));
  }, []);
  useEffect(() => {
    if (log.length) end.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [log]);

  const offline = (text: string): Msg => {
    const hits = search(text, lang, 3);
    return { role: "guide", mode: "offline", text: hits[0]?.snippet ?? null, sources: hits.map((h) => ({ title: tr(h.doc.title), href: h.doc.href })) };
  };

  const ask = async (text: string) => {
    const question = text.trim();
    if (!question || busy) return;
    setQ("");
    setLog((l) => [...l, { role: "user", text: question }]);
    progress.askedGuide();
    if (!ai) {
      setLog((l) => [...l, offline(question)]);
      return;
    }
    setBusy(true);
    try {
      const r = await fetch("/api/guide", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ question, lang }) });
      if (!r.ok) throw new Error(String(r.status));
      const d = (await r.json()) as { answer: string | null; sources: { title: string; href: string }[] };
      setLog((l) => [...l, { role: "guide", mode: "ai", text: d.answer, sources: d.sources }]);
    } catch {
      setLog((l) => [...l, offline(question)]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="felt flex min-h-svh flex-col bg-forest text-ivory">
      <div className="gutter mx-auto flex w-full max-w-4xl flex-1 flex-col pb-8 pt-[calc(var(--nav-h)+3.5rem)]">
        <div className="flex items-center gap-3 text-gold-bright">
          <HornMark className="h-6 w-6" />
          <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs ${ai ? "border-gold/50" : "border-ivory/20 text-ivory/70"}`}>
            {ai ? <Sparkles className="h-3.5 w-3.5" /> : <Database className="h-3.5 w-3.5" />}
            {ai ? "AI" : "Offline"}
          </span>
        </div>
        <h1 className="font-serif font-narrow mt-6 text-[clamp(3rem,1.8rem+4vw,6.5rem)] font-light leading-[0.92]">{t("guide.title")}</h1>
        <p className="mt-4 max-w-xl text-ivory/70">{t("guide.sub")}</p>
        <p className="mt-2 max-w-xl text-xs text-ivory/45">{ai ? t("guide.online") : t("guide.offline")}</p>

        <div className="mt-10 flex-1 space-y-6" aria-live="polite">
          {log.length === 0 && (
            <div>
              <p className="mb-3 text-sm text-ivory/55">{t("guide.suggest")}</p>
              <div className="flex flex-wrap gap-2">
                {suggestions[lang].map((s) => (
                  <button key={s} type="button" onClick={() => ask(s)} className="rounded-full border border-ivory/15 px-4 py-2 text-left text-sm text-ivory/80 transition-colors hover:border-gold hover:text-ivory">
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
          {log.map((m, i) =>
            m.role === "user" ? (
              <p key={i} className="pop-in ml-auto w-fit max-w-[85%] rounded-[var(--radius-lg)] rounded-br-md bg-ivory px-5 py-3 text-forest">
                {m.text}
              </p>
            ) : (
              <div key={i} className="pop-in max-w-[92%]">
                <p className="mb-2 flex items-center gap-2 text-xs text-gold-bright">
                  {m.mode === "ai" ? <Sparkles className="h-3.5 w-3.5" /> : <Database className="h-3.5 w-3.5" />}
                  {m.mode === "ai" ? "AI" : t("guide.found")}
                </p>
                <p className="font-serif text-[1.45rem] leading-snug">{m.text ?? t("guide.none")}</p>
                {m.sources.length > 0 && (
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {m.sources.map((s) => (
                      <li key={s.href + s.title}>
                        <Link href={s.href} className="inline-block rounded-full border border-ivory/15 px-3 py-1 text-xs text-ivory/70 hover:border-gold hover:text-ivory">
                          {s.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ),
          )}
          {busy && <p className="animate-pulse text-sm text-ivory/60">{t("guide.thinking")}…</p>}
          <div ref={end} />
        </div>

        <form
          className="sticky bottom-4 mt-8 flex items-center gap-2 rounded-full border border-ivory/20 bg-museum/80 p-1.5 pl-5 backdrop-blur focus-within:border-gold"
          onSubmit={(e) => {
            e.preventDefault();
            ask(q);
          }}
        >
          <label htmlFor="guide-q" className="sr-only">
            {t("guide.placeholder")}
          </label>
          <input id="guide-q" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("guide.placeholder")} className="min-w-0 flex-1 bg-transparent py-3 outline-none placeholder:text-ivory/40" maxLength={500} />
          <button type="submit" disabled={busy || !q.trim()} aria-label={t("guide.send")} className="grid h-11 w-11 place-items-center rounded-full bg-gold text-museum transition-opacity disabled:opacity-40">
            <ArrowUp className="h-5 w-5" />
          </button>
        </form>
      </div>
    </div>
  );
}
