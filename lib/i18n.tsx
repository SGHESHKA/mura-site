"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore } from "react";
import { ui, type UIKey } from "@/data/ui";

export type Lang = "kk" | "en" | "ru";
export type L = { kk: string; en: string; ru: string };
export const LANGS: { id: Lang; label: string; name: string }[] = [
  { id: "kk", label: "ҚАЗ", name: "Қазақша" },
  { id: "en", label: "ENG", name: "English" },
  { id: "ru", label: "РУС", name: "Русский" },
];

const KEY = "tamyr.lang";
const listeners = new Set<() => void>();

function read(): Lang {
  if (typeof window === "undefined") return "kk";
  const v = window.localStorage.getItem(KEY);
  return v === "en" || v === "ru" || v === "kk" ? v : "kk";
}
function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => e.key === KEY && cb();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: UIKey) => string;
  tr: (v: L | string | undefined) => string;
};
const I18nContext = createContext<Ctx | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(subscribe, read, () => "kk" as Lang);

  const setLang = useCallback((l: Lang) => {
    window.localStorage.setItem(KEY, l);
    listeners.forEach((cb) => cb());
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo<Ctx>(
    () => ({
      lang,
      setLang,
      t: (key) => ui[key]?.[lang] ?? ui[key]?.kk ?? key,
      tr: (v) => (v == null ? "" : typeof v === "string" ? v : v[lang] || v.kk),
    }),
    [lang, setLang],
  );
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const c = useContext(I18nContext);
  if (!c) throw new Error("useI18n must be used inside I18nProvider");
  return c;
}
