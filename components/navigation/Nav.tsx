"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, UserRound, X } from "lucide-react";
import { LANGS, useI18n } from "@/lib/i18n";
import { useProgress } from "@/lib/progress";
import { Wordmark } from "@/components/art/Ornament";
import type { UIKey } from "@/data/ui";

export const NAV: { href: string; key: UIKey }[] = [
  { href: "/", key: "nav.home" },
  { href: "/museum", key: "nav.museum" },
  { href: "/explore", key: "nav.explore" },
  { href: "/history", key: "nav.history" },
  { href: "/people", key: "nav.people" },
  { href: "/learn", key: "nav.learn" },
  { href: "/game", key: "nav.game" },
  { href: "/workshop", key: "nav.workshop" },
  { href: "/guide", key: "nav.guide" },
];

function LangSwitch({ large = false }: { large?: boolean }) {
  const { lang, setLang, t } = useI18n();
  return (
    <div role="group" aria-label={t("nav.language")} className={`flex items-center rounded-full border border-ivory/15 p-0.5 ${large ? "text-sm" : "text-[0.6875rem]"}`}>
      {LANGS.map((l) => (
        <button
          key={l.id}
          type="button"
          lang={l.id}
          onClick={() => setLang(l.id)}
          aria-pressed={lang === l.id}
          title={l.name}
          className={`rounded-full font-semibold tracking-wider transition-colors ${large ? "px-4 py-2" : "px-2.5 py-1.5"} ${lang === l.id ? "bg-ivory text-museum" : "text-ivory/60 hover:text-ivory"}`}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}

export function Nav() {
  const { t } = useI18n();
  const path = usePathname();
  const { xp } = useProgress();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  const isActive = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // close the menu on navigation
  const [lastPath, setLastPath] = useState(path);
  if (lastPath !== path) {
    setLastPath(path);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>("a,button")?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuBtn.current?.focus();
      }
      if (e.key === "Tab" && panel.current) {
        const els = panel.current.querySelectorAll<HTMLElement>("a,button");
        const first = els[0];
        const last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", key);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", key);
    };
  }, [open]);

  return (
    <>
      <a href="#main" className="sr-only z-[100] rounded bg-gold px-4 py-2 text-museum focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        {t("nav.skip")}
      </a>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        <nav
          aria-label="MURA"
          className={`glass pointer-events-auto mx-auto flex h-14 max-w-[1600px] items-center justify-between gap-4 rounded-full pl-5 pr-2 text-ivory transition-[background-color,box-shadow] duration-500 ${scrolled ? "!bg-museum/75 shadow-[var(--shadow-museum)]" : ""}`}
        >
          <Link href="/" aria-label="MURA — Басты бет" className="shrink-0">
            <Wordmark />
          </Link>

          <ul className="hidden items-center gap-0.5 xl:flex">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={isActive(n.href) ? "page" : undefined}
                  className={`relative rounded-full px-3 py-2 text-[0.8125rem] font-medium transition-colors ${isActive(n.href) ? "text-ivory" : "text-ivory/60 hover:text-ivory"}`}
                >
                  {t(n.key)}
                  {isActive(n.href) && <span aria-hidden className="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-gold" />}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <LangSwitch />
            </div>
            <Link
              href="/profile"
              aria-label={`${t("nav.profile")}: ${xp} XP`}
              className={`flex h-10 items-center gap-2 rounded-full border px-3 text-[0.75rem] font-semibold transition-colors ${isActive("/profile") ? "border-gold bg-gold text-museum" : "border-ivory/15 hover:border-gold"}`}
            >
              <UserRound className="h-4 w-4" />
              <span className="tabular-nums">{xp} XP</span>
            </Link>
            <button
              ref={menuBtn}
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="grid h-10 w-10 place-items-center rounded-full bg-ivory text-museum xl:hidden"
            >
              <Menu className="h-5 w-5" />
              <span className="sr-only">{t("nav.menu")}</span>
            </button>
          </div>
        </nav>
      </header>

      {/* mobile / tablet menu */}
      <div
        id="mobile-menu"
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label={t("nav.menu")}
        aria-hidden={!open}
        inert={!open}
        className={`felt fixed inset-0 z-[60] flex flex-col bg-forest text-ivory transition-[clip-path] duration-700 ease-[var(--ease-curtain)] xl:hidden ${open ? "[clip-path:inset(0_0_0_0)]" : "[clip-path:inset(0_0_100%_0)]"}`}
      >
        <div className="flex h-[4.75rem] items-center justify-between px-6 pt-3">
          <Wordmark />
          <button type="button" onClick={() => setOpen(false)} className="grid h-11 w-11 place-items-center rounded-full border border-ivory/20">
            <X className="h-5 w-5" />
            <span className="sr-only">{t("nav.close")}</span>
          </button>
        </div>
        <ul className="flex flex-1 flex-col justify-center gap-1 overflow-y-auto px-6">
          {[...NAV, { href: "/profile", key: "nav.profile" as UIKey }, { href: "/about", key: "nav.about" as UIKey }].map((n, i) => (
            <li
              key={n.href}
              className="overflow-hidden"
              style={{ transitionDelay: open ? `${180 + i * 45}ms` : "0ms" }}
            >
              <Link
                href={n.href}
                aria-current={isActive(n.href) ? "page" : undefined}
                className={`font-serif font-narrow block py-1 text-[clamp(2rem,8vw,3.5rem)] font-light leading-[1.05] transition-[transform,color] duration-700 ease-[var(--ease-museum)] ${open ? "translate-y-0" : "translate-y-full"} ${isActive(n.href) ? "text-gold-bright" : "hover:text-gold-bright"}`}
                style={{ transitionDelay: open ? `${160 + i * 45}ms` : "0ms" }}
              >
                {t(n.key)}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-between gap-4 border-t border-ivory/10 px-6 py-5">
          <LangSwitch large />
        </div>
      </div>
    </>
  );
}
