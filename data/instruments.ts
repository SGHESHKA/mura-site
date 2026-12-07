import type { L } from "@/lib/i18n";
import type { InstrumentId } from "@/lib/instruments";

const s = (kk: string, en: string, ru: string): L => ({ kk, en, ru });

export type InstrumentInfo = {
  id: InstrumentId;
  name: L;
  kind: L;
  text: L;
  /** museum exhibit slug, when the instrument has one */
  artifact?: string;
  color: { bg: string; accent: string };
};

export const instruments: InstrumentInfo[] = [
  {
    id: "dombra",
    name: s("Домбыра", "Dombra", "Домбра"),
    kind: s("Шертпелі аспап", "Plucked lute", "Щипковый инструмент"),
    text: s(
      "Екі ішек кварта аралығында келтіріледі. Орындаушы екі ішекті қатар қағып, күй тартады.",
      "Two strings tuned a fourth apart. The player strikes both strings together to play a küy.",
      "Две струны настроены в кварту. Исполнитель ударяет по обеим струнам сразу, играя кюй.",
    ),
    artifact: "dombra",
    color: { bg: "#3a2416", accent: "#dcb878" },
  },
  {
    id: "kobyz",
    name: s("Қылқобыз", "Kyl-kobyz", "Кыл-кобыз"),
    kind: s("Ысқышты аспап", "Bowed fiddle", "Смычковый инструмент"),
    text: s(
      "Ішектері мен ысқышы жылқы қылынан тартылады. Ертеде бақсылар мен жыраулардың аспабы болған.",
      "Its strings and bow are made of horsehair. It was once the instrument of baksy healers and zhyrau poets.",
      "Струны и смычок делают из конского волоса. В прошлом — инструмент баксы и жырау.",
    ),
    artifact: "kobyz",
    color: { bg: "#2a1d14", accent: "#c29a5b" },
  },
  {
    id: "sybyzgy",
    name: s("Сыбызғы", "Sybyzgy", "Сыбызгы"),
    kind: s("Үрмелі аспап", "End-blown flute", "Духовой инструмент"),
    text: s(
      "Ағаштан не қамыстан жасалады. Сыбызғышы әуенмен бірге тамағымен ұзақ бір дыбысты гуілдетіп отырады.",
      "Made of wood or reed. The player hums a long drone in the throat while blowing the melody.",
      "Делается из дерева или тростника. Исполнитель одновременно гудит горлом протяжный бурдон.",
    ),
    color: { bg: "#1f2b22", accent: "#b8c79a" },
  },
  {
    id: "shankobyz",
    name: s("Шаңқобыз", "Shankobyz", "Шанкобыз"),
    kind: s("Тілшелі аспап", "Jaw harp", "Варган"),
    text: s(
      "Металл аспапты тіске тақап, тілшесін саусақпен шертеді. Дыбыс бояуын ауыз қуысы мен тыныс өзгертеді.",
      "The metal frame rests against the teeth and its tongue is flicked by a finger. The mouth and breath shape the tone.",
      "Металлический варган прижимают к зубам и щиплют язычок пальцем. Тембр меняют полостью рта и дыханием.",
    ),
    color: { bg: "#1b2026", accent: "#a9bccc" },
  },
  {
    id: "dauylpaz",
    name: s("Дауылпаз", "Dauylpaz", "Дауылпаз"),
    kind: s("Ұрмалы аспап", "Kettle drum", "Ударный инструмент"),
    text: s(
      "Тері керілген шағын даңғыра. Ертеде жорықта, аңшылықта және дабыл қағуда белгі беру үшін қолданылған.",
      "A small drum with a stretched hide. It was used to give signals in campaigns, on hunts and as an alarm.",
      "Небольшой барабан с натянутой кожей. Им подавали сигналы в походе, на охоте и при тревоге.",
    ),
    color: { bg: "#34160f", accent: "#e0a07a" },
  },
];

export const instrumentById = (id: string) => instruments.find((i) => i.id === id);
