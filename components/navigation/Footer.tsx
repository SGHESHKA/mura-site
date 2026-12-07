"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { HornBand, Wordmark } from "@/components/art/Ornament";
import { NAV } from "./Nav";

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="felt relative overflow-hidden bg-museum text-ivory">
      <HornBand count={40} className="h-6 w-full text-gold/25" />
      <div className="gutter mx-auto grid max-w-[1600px] gap-10 py-16 md:grid-cols-[1.2fr_1fr]">
        <div>
          <Wordmark />
          <p className="font-serif mt-6 max-w-md text-[1.75rem] font-light leading-tight text-ivory/90">{t("footer.tagline")}</p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-ivory/50">{t("footer.note")}</p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
          {[...NAV, { href: "/profile", key: "nav.profile" as const }, { href: "/about", key: "nav.about" as const }].map((n) => (
            <Link key={n.href} href={n.href} className="link-underline w-fit py-1 text-ivory/65 hover:text-ivory">
              {t(n.key)}
            </Link>
          ))}
        </nav>
      </div>
      <div className="gutter mx-auto flex max-w-[1600px] flex-wrap justify-between gap-2 border-t border-ivory/10 py-6 text-xs text-ivory/40">
        <span>© 2026 MURA</span>
        <Link href="/about" className="hover:text-ivory/70">
          ASSETS / {t("common.sources")}
        </Link>
      </div>
    </footer>
  );
}
