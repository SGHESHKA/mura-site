"use client";

import Link from "next/link";
import { useI18n, type L } from "@/lib/i18n";
import { PageHeader } from "@/components/ui/PageHeader";

const s = (kk: string, en: string, ru: string): L => ({ kk, en, ru });

const C = {
  title: s("Жоба туралы", "About MURA", "О проекте"),
  sub: s(
    "MURA — қазақ мәдениетін онлайн мұражай, мәдени саяхат және тіл үйрену арқылы ашатын цифрлық платформа.",
    "MURA is a digital platform that opens up Kazakh culture through an online museum, cultural journeys and language learning.",
    "MURA — цифровая платформа, открывающая казахскую культуру через онлайн-музей, культурные путешествия и изучение языка.",
  ),
  whyT: s("Неге MURA?", "Why MURA?", "Зачем MURA?"),
  why: s(
    "«Мұра» — ата-бабадан қалған байлық: зат, күй, сөз және білім. Жоба жастарға мұраны жаттатпай, қолмен ұстатып, айналдырып, атын атауға үйретеді: экспонат — сөзге, сөз — тілге айналады.",
    "Mura means heritage — what the generations before us left behind: objects, music, words and knowledge. Instead of asking young people to memorise it, MURA lets them hold it, turn it and name it: the exhibit becomes a word, and the word becomes language.",
    "«Мұра» — наследие: вещи, музыка, слова и знания, оставленные предками. Вместо заучивания MURA даёт наследие в руки: экспонат можно повернуть и назвать — так экспонат становится словом, а слово — языком.",
  ),
  honestT: s("Нені нақты, нені реконструкция деп көрсетеміз", "What is real and what is reconstructed", "Что реально, а что реконструкция"),
  honest: [
    s("Барлық 3D модельдер — MURA командасы кодпен жасаған оңайлатылған білім беру реконструкциялары. Олар мұражайлық скан емес.", "All 3D models are simplified educational reconstructions built in code by the MURA team. They are not museum scans.", "Все 3D-модели — упрощённые образовательные реконструкции, созданные в коде командой MURA. Это не музейные сканы."),
    s("Мәдени мәтіндер жалпыға қолжетімді анықтамалық дереккөздерге сүйенеді; әр экспонат бетінде дереккөздер көрсетілген.", "Cultural texts are based on publicly available reference sources, listed on each exhibit page.", "Культурные тексты основаны на общедоступных справочных источниках, указанных на страницах экспонатов."),
    s("AI Жолсерік API кілті болмаса, офлайн режимде тек MURA білім қорынан іздейді және мұны ашық көрсетеді.", "Without an API key, AI Zholserik runs offline, searching only the MURA knowledge base, and says so.", "Без API-ключа AI Жолсерік работает офлайн, ищет только в базе знаний MURA и честно об этом сообщает."),
    s("Айтылым аудиосы құрылғыда қазақ дауысы болғанда ғана қолжетімді.", "Pronunciation audio is available only when the device has a Kazakh voice.", "Аудио произношения доступно только при наличии казахского голоса на устройстве."),
  ],
  roadT: s("Даму жоспары", "Roadmap", "Дорожная карта"),
  road: [
    [s("1-кезең", "Phase 1", "Этап 1"), s("Дизайн жүйесі, 3D басты бет, экспонат ауыстыру", "Design system, 3D homepage, exhibit switching", "Дизайн-система, 3D-главная, смена экспонатов"), s("Дайын", "Done", "Готово")],
    [s("2-кезең", "Phase 2", "Этап 2"), s("Мұражай, киіз үй, сабақтар, тесттер, ою шеберханасы, жергілікті прогресс", "Museum, yurt, lessons, quizzes, ornament workshop, local progress", "Музей, юрта, уроки, тесты, мастерская, локальный прогресс"), s("Дайын", "Done", "Готово")],
    [s("3-кезең", "Phase 3", "Этап 3"), s("Аккаунттар, бұлттық синхрондау, кеңейтілген ЖИ, жаңа кеңістіктер", "Accounts, cloud sync, extended AI, new spaces", "Аккаунты, облачная синхронизация, расширенный ИИ, новые пространства"), s("Жоспарда", "Planned", "В планах")],
  ] as L[][],
  techT: s("Технология", "Technology", "Технологии"),
  tech: "Next.js · React · TypeScript · Tailwind CSS · Three.js · React Three Fiber · Drei · GSAP ScrollTrigger · Lenis",
};

export function About() {
  const { tr } = useI18n();
  return (
    <div className="paper">
      <PageHeader title={tr(C.title)} sub={tr(C.sub)} tone="paper" />
      <div className="gutter mx-auto grid max-w-[1600px] gap-20 pb-32 lg:grid-cols-[1fr_1fr]">
        <section>
          <h2 className="font-serif text-3xl">{tr(C.whyT)}</h2>
          <p className="font-serif mt-5 max-w-xl text-[1.35rem] leading-[1.6] text-forest/85">{tr(C.why)}</p>
          <h2 className="font-serif mt-16 text-3xl">{tr(C.roadT)}</h2>
          <ol className="mt-6 border-t border-forest/15">
            {C.road.map(([phase, text, status]) => (
              <li key={phase.en} className="grid grid-cols-[6rem_1fr_auto] items-baseline gap-4 border-b border-forest/15 py-4">
                <span className="font-serif text-lg">{tr(phase)}</span>
                <span className="text-forest/75">{tr(text)}</span>
                <span className={`text-xs ${status.en === "Done" ? "text-emerald" : "text-bronze"}`}>{tr(status)}</span>
              </li>
            ))}
          </ol>
          <h2 className="font-serif mt-16 text-3xl">{tr(C.techT)}</h2>
          <p className="mt-4 text-forest/70">{C.tech}</p>
        </section>
        <section>
          <h2 className="font-serif text-3xl">{tr(C.honestT)}</h2>
          <ul className="mt-6 space-y-4">
            {C.honest.map((h) => (
              <li key={h.en} className="border-l-2 border-gold pl-4 leading-relaxed text-forest/80">
                {tr(h)}
              </li>
            ))}
          </ul>
          <div className="mt-12 rounded-[var(--radius-lg)] bg-forest p-8 text-ivory">
            <p className="font-serif text-3xl font-light">Smart Nomad Startup Battle</p>
            <p className="mt-2 text-ivory/70">Qazaq Identity</p>
            <Link href="/museum" className="btn btn-gold mt-8">
              {tr(s("Мұражайға кіру", "Enter the museum", "Войти в музей"))}
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
