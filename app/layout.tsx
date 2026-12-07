import type { Metadata, Viewport } from "next";
import { Manrope, Noto_Serif_Display } from "next/font/google";
import "./globals.css";
import { I18nProvider } from "@/lib/i18n";
import { Nav } from "@/components/navigation/Nav";
import { Footer } from "@/components/navigation/Footer";
import { SmoothScroll } from "@/components/motion/SmoothScroll";

// Both families ship cyrillic-ext, which covers Ә Ғ Қ Ң Ө Ұ Ү Һ І.
const display = Noto_Serif_Display({
  variable: "--font-display",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  axes: ["wdth"],
  display: "swap",
});
const sans = Manrope({
  variable: "--font-ui",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "MURA — Өз тамырыңды таны.", template: "%s — MURA" },
  description:
    "MURA — қазақ мәдениетін, тарихын және тілін интерактивті 3D мұражай, саяхат және ойын арқылы зерттеуге арналған цифрлық платформа.",
  applicationName: "MURA",
};

export const viewport: Viewport = {
  themeColor: "#10251E",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="kk" className={`${display.variable} ${sans.variable}`} suppressHydrationWarning>
      <body className="min-h-svh antialiased">
        <I18nProvider>
          <SmoothScroll />
          <Nav />
          <main id="main">{children}</main>
          <Footer />
        </I18nProvider>
      </body>
    </html>
  );
}
