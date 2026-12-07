"use client";

import Link from "next/link";
import { Award, Lock } from "lucide-react";
import { useI18n, type L } from "@/lib/i18n";
import { levelFor, progress, useProgress, type Progress } from "@/lib/progress";
import { artifactBySlug, artifacts } from "@/data/artifacts";
import { personBySlug } from "@/data/people";
import type { UIKey } from "@/data/ui";
import { lessons } from "@/data/lessons";
import { yurtObjects } from "@/data/yurt";
import { ArtifactGlyph } from "@/components/art/ArtifactGlyph";
import { PageHeader } from "@/components/ui/PageHeader";

const s = (kk: string, en: string, ru: string): L => ({ kk, en, ru });
const ACHIEVEMENTS: { id: string; name: L; desc: L; done: (p: Progress) => boolean }[] = [
  { id: "first-save", name: s("Алғашқы экспонат", "First exhibit", "Первый экспонат"), desc: s("Бір экспонатты сақтаңыз", "Save one exhibit", "Сохраните экспонат"), done: (p) => p.saved.length >= 1 },
  { id: "curator", name: s("Кураторлық көз", "Curator's eye", "Взгляд куратора"), desc: s("5 экспонат сақтаңыз", "Save 5 exhibits", "Сохраните 5 экспонатов"), done: (p) => p.saved.length >= 5 },
  { id: "words10", name: s("Сөзқұмар", "Word collector", "Собиратель слов"), desc: s("Сөздікке 10 сөз қосыңыз", "Add 10 words", "Добавьте 10 слов"), done: (p) => p.vocab.length >= 10 },
  { id: "lesson1", name: s("Алғашқы сабақ", "First lesson", "Первый урок"), desc: s("Бір сабақты аяқтаңыз", "Complete a lesson", "Пройдите урок"), done: (p) => Object.keys(p.lessons).length >= 1 },
  { id: "all-lessons", name: s("Шәкірт", "Apprentice", "Ученик"), desc: s("Барлық сабақты аяқтаңыз", "Complete all lessons", "Пройдите все уроки"), done: (p) => lessons.every((l) => p.lessons[l.slug]) },
  { id: "yurt", name: s("Шаңырақ иесі", "Keeper of the shanyrak", "Хранитель шанырака"), desc: s("Киіз үйдегі барлық затты табыңыз", "Find every object in the yurt", "Найдите все предметы в юрте"), done: (p) => p.yurtFound.length >= yurtObjects.length },
  { id: "artist", name: s("Шебер", "Craftsperson", "Мастер"), desc: s("Ою сақтаңыз", "Save an ornament", "Сохраните орнамент"), done: (p) => p.designs.length >= 1 },
  { id: "perfect", name: s("Мүлтіксіз", "Flawless", "Безупречно"), desc: s("Тестті толық дұрыс тапсырыңыз", "Ace a quiz", "Пройдите тест без ошибок"), done: (p) => Object.values(p.quizzes).some((q) => q.score === q.total && q.total > 0) },
];

export function Profile() {
  const { t, tr, lang } = useI18n();
  const p = useProgress();
  const lv = levelFor(p.xp);

  const reset = () => {
    if (window.confirm(t("profile.resetConfirm"))) progress.reset();
  };

  return (
    <div className="bg-museum text-ivory">
      <PageHeader title={t("profile.title")}>
        <p className="mt-5 inline-flex rounded-full border border-ivory/15 px-4 py-2 text-sm text-ivory/70">
          {t("profile.guest")} — {t("profile.guestNote")}
        </p>
      </PageHeader>
      <div className="gutter mx-auto max-w-[1600px] space-y-20 pb-32">
        <section className="grid gap-6 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="felt rounded-[var(--radius-md)] bg-forest p-6">
            <p className="text-sm text-ivory/60">
              {t("profile.level")} {lv.level}
            </p>
            <p className="font-serif mt-2 text-6xl font-light tabular-nums">
              {p.xp} <span className="text-2xl text-gold-bright">XP</span>
            </p>
            <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-ivory/10" role="progressbar" aria-valuemin={0} aria-valuemax={lv.need} aria-valuenow={lv.into} aria-label={t("profile.level")}>
              <div className="h-full bg-gold transition-[width] duration-700" style={{ width: `${(lv.into / lv.need) * 100}%` }} />
            </div>
            <p className="mt-2 text-xs text-ivory/45 tabular-nums">
              {lv.into} / {lv.need}
            </p>
          </div>
          {[
            { label: t("profile.saved"), value: `${p.saved.length}/${artifacts.length}` },
            { label: t("profile.lessons"), value: `${Object.keys(p.lessons).length}/${lessons.length}` },
            { label: t("learn.myWords"), value: String(p.vocab.length) },
          ].map((x) => (
            <div key={x.label} className="rounded-[var(--radius-md)] border border-ivory/10 p-6">
              <p className="text-sm text-ivory/55">{x.label}</p>
              <p className="font-serif mt-2 text-5xl font-light tabular-nums">{x.value}</p>
            </div>
          ))}
        </section>

        <section>
          <h2 className="font-serif mb-6 text-3xl">{t("profile.achievements")}</h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {ACHIEVEMENTS.map((a) => {
              const done = a.done(p);
              return (
                <li key={a.id} className={`flex items-start gap-3 rounded-[var(--radius-md)] border p-4 ${done ? "border-gold/50 bg-gold/10" : "border-ivory/10 opacity-60"}`}>
                  <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${done ? "bg-gold text-museum" : "bg-ivory/10 text-ivory/50"}`}>{done ? <Award className="h-5 w-5" /> : <Lock className="h-4 w-4" />}</span>
                  <span>
                    <span className="font-serif block text-lg leading-tight">{tr(a.name)}</span>
                    <span className="text-xs text-ivory/55">{tr(a.desc)}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </section>

        <section>
          <h2 className="font-serif mb-6 text-3xl">{t("profile.saved")}</h2>
          {p.saved.length === 0 ? (
            <p className="text-ivory/55">
              {t("profile.savedEmpty")}{" "}
              <Link href="/museum" className="link-underline text-gold-bright">
                {t("hero.cta2")}
              </Link>
            </p>
          ) : (
            <ul className="no-scrollbar flex gap-4 overflow-x-auto">
              {p.saved.map((slug) => {
                const a = artifactBySlug(slug);
                if (!a) return null;
                return (
                  <li key={slug} className="w-44 shrink-0">
                    <Link href={`/museum/${slug}`} className="group block">
                      <div className="grid aspect-[4/5] place-items-center rounded-[var(--radius-sm)]" style={{ background: `radial-gradient(90% 80% at 50% 40%, ${a.palette.inner}, ${a.palette.outer})` }}>
                        <ArtifactGlyph slug={slug} className="h-[70%]" style={{ color: a.palette.accent }} />
                      </div>
                      <p className="font-serif mt-2 text-lg group-hover:text-gold-bright">{tr(a.name)}</p>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <section className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-serif mb-6 text-3xl">{t("learn.myWords")}</h2>
            {p.vocab.length === 0 ? (
              <p className="text-ivory/55">{t("learn.myWordsEmpty")}</p>
            ) : (
              <ul className="flex flex-wrap gap-2">
                {p.vocab.map((v) => (
                  <li key={v.id} className="rounded-full border border-ivory/15 px-3 py-1.5">
                    <span lang="kk" className="font-serif">
                      {v.word}
                    </span>
                    <span className="ml-2 text-xs text-ivory/50">{lang === "kk" ? v.meaning.en : tr(v.meaning)}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div>
            <h2 className="font-serif mb-6 text-3xl">{t("profile.quizzes")}</h2>
            <ul className="divide-y divide-ivory/10">
              {Object.entries(p.lessons).map(([id, r]) => (
                <li key={id} className="flex justify-between py-2.5 text-sm">
                  <span>{tr(lessons.find((l) => l.slug === id)?.title) || id}</span>
                  <span className="tabular-nums text-gold-bright">
                    {r.score}/{r.total}
                  </span>
                </li>
              ))}
              {Object.entries(p.quizzes).map(([id, r]) => {
                const a = artifactBySlug(id.replace(/^(artifact|home)-/, ""));
                const person = id.startsWith("person-") ? personBySlug(id.slice(7)) : undefined;
                return (
                  <li key={id} className="flex justify-between py-2.5 text-sm">
                    <span>
                      {t("common.quiz")}: {a ? tr(a.name) : person ? tr(person.name) : id}
                    </span>
                    <span className="tabular-nums text-gold-bright">
                      {r.score}/{r.total}
                    </span>
                  </li>
                );
              })}
              {Object.entries(p.game ?? {}).map(([topic, pts]) => (
                <li key={`game-${topic}`} className="flex justify-between py-2.5 text-sm">
                  <span>
                    {t("game.title")}: {t(`game.t.${topic}` as UIKey)}
                  </span>
                  <span className="tabular-nums text-gold-bright">
                    {pts} {t("game.points")}
                  </span>
                </li>
              ))}
              {Object.keys(p.lessons).length + Object.keys(p.quizzes).length + Object.keys(p.game ?? {}).length === 0 && <li className="py-2.5 text-ivory/55">—</li>}
            </ul>
          </div>
        </section>

        {p.designs.length > 0 && (
          <section>
            <h2 className="font-serif mb-6 text-3xl">{t("profile.designs")}</h2>
            <ul className="grid grid-cols-3 gap-3 sm:grid-cols-6">
              {p.designs.map((d) => (
                <li key={d.id} className="aspect-square overflow-hidden rounded-[var(--radius-sm)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`data:image/svg+xml;utf8,${encodeURIComponent(d.svg)}`} alt="" className="h-full w-full" />
                </li>
              ))}
            </ul>
          </section>
        )}

        <button type="button" onClick={reset} className="btn btn-line">
          {t("profile.reset")}
        </button>
      </div>
    </div>
  );
}
