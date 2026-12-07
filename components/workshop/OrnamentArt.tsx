import { forwardRef } from "react";
import { motifs, type Motif } from "@/data/ornaments";

export type OrnamentSettings = {
  motif: string;
  fg: string;
  bg: string;
  accent: string;
  symmetry: number; // 1, 2, 4, 6, 8 radial copies
  rotation: number; // degrees
  scale: number; // 0.4 – 1.2
  layout: "single" | "tile" | "border";
  repeat: number; // tiles per side (tile layout)
  stroke: number;
};

export const DEFAULT_ORNAMENT: OrnamentSettings = {
  motif: "koshkar",
  fg: "#C29A5B",
  bg: "#10251E",
  accent: "#A8322A",
  symmetry: 4,
  rotation: 0,
  scale: 1,
  layout: "single",
  repeat: 3,
  stroke: 5,
};

function MotifPaths({ m }: { m: Motif }) {
  return (
    <>
      {m.paths.map((p, i) => (
        <path key={i} d={p.d} transform={p.r ? `rotate(${p.r} 50 50)` : undefined} />
      ))}
    </>
  );
}

/** A medallion: the motif repeated radially, placed at the centre of a 100×100 cell. */
function Medallion({ s, m }: { s: OrnamentSettings; m: Motif }) {
  const n = s.symmetry;
  return (
    <g transform={`translate(50 50) rotate(${s.rotation}) scale(${s.scale})`}>
      {Array.from({ length: n }, (_, i) => (
        <g key={i} transform={`rotate(${(360 / n) * i}) ${n > 1 ? "translate(0 -25) scale(0.56)" : ""} translate(-50 -50)`}>
          <MotifPaths m={m} />
        </g>
      ))}
      {n > 1 && <circle r="4" fill={s.accent} stroke="none" />}
    </g>
  );
}

/** Pure SVG rendering of an ornament composition (exportable as-is). */
export const OrnamentArt = forwardRef<SVGSVGElement, { s: OrnamentSettings; size?: number; className?: string; title?: string }>(function OrnamentArt(
  { s, size = 600, className, title },
  ref,
) {
  const m = motifs.find((x) => x.id === s.motif) ?? motifs[0];
  const sw = s.stroke;
  return (
    <svg ref={ref} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width={size} height={size} className={className} role="img" aria-label={title}>
      {title && <title>{title}</title>}
      <rect width="600" height="600" fill={s.bg} />
      <g fill="none" stroke={s.fg} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
        {s.layout === "single" && (
          <g transform="translate(60 60) scale(4.8)">
            <g strokeWidth={sw / 4.8}>
              <Medallion s={s} m={m} />
            </g>
          </g>
        )}
        {s.layout === "tile" &&
          Array.from({ length: s.repeat * s.repeat }, (_, i) => {
            const r = s.repeat;
            const cell = 600 / r;
            const x = (i % r) * cell;
            const y = Math.floor(i / r) * cell;
            const flip = (Math.floor(i / r) + (i % r)) % 2 === 1;
            return (
              <g key={i} transform={`translate(${x} ${y}) scale(${cell / 100})`}>
                <g strokeWidth={sw / (cell / 100)} stroke={flip ? s.accent : s.fg}>
                  <Medallion s={{ ...s, rotation: s.rotation + (flip ? 45 : 0) }} m={m} />
                </g>
              </g>
            );
          })}
        {s.layout === "border" && (
          <>
            <rect x="20" y="20" width="560" height="560" strokeWidth={sw * 0.6} />
            <rect x="96" y="96" width="408" height="408" strokeWidth={sw * 0.4} />
            {Array.from({ length: 28 }, (_, i) => {
              const side = Math.floor(i / 7);
              const k = i % 7;
              const pos = 58 + k * 80;
              const [x, y, rot] =
                side === 0 ? [pos, 58, 0] : side === 1 ? [542, pos, 90] : side === 2 ? [600 - pos, 542, 180] : [58, 600 - pos, 270];
              return (
                <g key={i} transform={`translate(${x} ${y}) rotate(${rot}) scale(0.62) translate(-50 -50)`} strokeWidth={sw / 0.62 / 1.4} stroke={k % 2 ? s.accent : s.fg}>
                  <MotifPaths m={m} />
                </g>
              );
            })}
            <g transform="translate(150 150) scale(3)">
              <g strokeWidth={sw / 3}>
                <Medallion s={s} m={m} />
              </g>
            </g>
          </>
        )}
      </g>
    </svg>
  );
});
