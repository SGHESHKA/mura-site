import type { SVGProps } from "react";

/** The MURA ram-horn mark — the recurring structural ornament of the identity. */
export function HornMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth={6} strokeLinecap="round" aria-hidden {...props}>
      <path d="M50 92L50 60C50 40 40 28 27 30C14 32 12 50 23 55C32 58 38 48 31 42M50 60C50 40 60 28 73 30C86 32 88 50 77 55C68 58 62 48 69 42" />
    </svg>
  );
}

/** A horizontal band of alternating horn motifs, used as a section divider. */
export function HornBand({ count = 9, className = "" }: { count?: number; className?: string }) {
  return (
    <svg viewBox={`0 0 ${count * 40} 40`} className={className} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" aria-hidden preserveAspectRatio="xMidYMid meet">
      {Array.from({ length: count }, (_, i) => (
        <g key={i} transform={`translate(${i * 40} ${i % 2 ? 40 : 0}) scale(0.4 ${i % 2 ? -0.4 : 0.4})`}>
          <path d="M50 92L50 60C50 40 40 28 27 30C14 32 12 50 23 55C32 58 38 48 31 42M50 60C50 40 60 28 73 30C86 32 88 50 77 55C68 58 62 48 69 42" />
        </g>
      ))}
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <HornMark className="h-6 w-6 text-gold" />
      <span className="font-serif text-[1.35rem] font-medium leading-none tracking-[0.18em]">MURA</span>
    </span>
  );
}
