import type { SVGProps } from "react";

/**
 * Line drawings of each exhibit (original MURA illustrations). Used for
 * thumbnails, gallery plates and as the WebGL fallback.
 */
const drawings: Record<string, React.ReactNode> = {
  // instruments without a 3D exhibit (sound section)
  sybyzgy: (
    <>
      <path d="M95 18H105L109 224H91Z" />
      <path d="M95 18L100 12L105 18" />
      <path d="M93.5 52H106.5M92 196H108" opacity=".6" />
      {[120, 142, 164, 186].map((y) => (
        <ellipse key={y} cx="100" cy={y} rx="2.6" ry="3.4" />
      ))}
      <path d="M80 30C70 40 70 56 80 66M120 30C130 40 130 56 120 66" opacity=".35" />
    </>
  ),
  shankobyz: (
    <>
      <path d="M100 38C78 38 66 54 66 74C66 96 82 108 93 116V206M100 38C122 38 134 54 134 74C134 96 118 108 107 116V206" />
      <path d="M93 206H107" />
      <path d="M100 52V212Q100 226 114 228" strokeWidth={2.4} />
      <path d="M78 74C78 62 88 52 100 52C112 52 122 62 122 74" opacity=".45" />
      <path d="M128 222C140 214 146 204 146 194M134 230C150 222 158 208 158 194" opacity=".35" />
    </>
  ),
  dauylpaz: (
    <>
      <ellipse cx="100" cy="96" rx="64" ry="16" />
      <path d="M36 96C36 166 66 206 100 206C134 206 164 166 164 96" />
      <path d="M44 120L60 150L76 120L92 156L108 120L124 156L140 120L156 150" opacity=".55" />
      <path d="M82 206L76 222H124L118 206" opacity=".7" />
      <path d="M150 30L114 84" strokeWidth={2.4} />
      <circle cx="112" cy="87" r="5" />
    </>
  ),
  dombra: (
    <>
      <path d="M100 228C70 228 58 200 60 178C62 150 84 130 95 112H105C116 130 138 150 140 178C142 200 130 228 100 228Z" />
      <path d="M95 112V34M105 112V34M94 34L96 10H104L106 34" />
      <path d="M86 17H114M86 27H114" />
      {[40, 50, 59, 67, 74, 81, 87, 93, 98, 103].map((y) => (
        <path key={y} d={`M95 ${y}H105`} opacity=".7" />
      ))}
      <path d="M98.4 212V12M101.6 212V12" opacity=".8" />
      <path d="M91 212H109" />
      <path d="M100 196C100 184 92 178 86 180C80 182 82 192 88 190M100 196C100 184 108 178 114 180C120 182 118 192 112 190" opacity=".85" />
      <circle cx="94" cy="134" r="2" />
      <circle cx="100" cy="132" r="2" />
      <circle cx="106" cy="134" r="2" />
    </>
  ),
  "kiiz-uy": (
    <>
      <path d="M16 212H184" opacity=".5" />
      <path d="M34 212V150H166V212" />
      <path d="M34 150L84 92H116L166 150" />
      <ellipse cx="100" cy="92" rx="16" ry="4" />
      <path d="M90 92L100 84L110 92" opacity=".7" />
      <path d="M34 158H166M34 164H166" opacity=".6" />
      <path d="M88 212V176H112V212" />
      <path d="M92 196H108M100 180V208" opacity=".6" />
      {[48, 60, 72, 128, 140, 152].map((x) => (
        <path key={x} d={`M${x} 170L${x + 10} 206M${x + 10} 170L${x} 206`} opacity=".45" />
      ))}
      {[52, 68, 84, 116, 132, 148].map((x) => (
        <path key={x} d={`M${x} 148L${x < 100 ? 90 : 110} 96`} opacity=".35" />
      ))}
    </>
  ),
  shanyrak: (
    <>
      <circle cx="100" cy="120" r="66" />
      <circle cx="100" cy="120" r="58" opacity=".6" />
      <path d="M46 98Q100 76 154 98M42 120Q100 98 158 120M46 142Q100 120 154 142" />
      <path d="M78 66Q100 120 78 174M100 62Q122 120 100 178M122 66Q144 120 122 174" />
      {Array.from({ length: 24 }, (_, i) => {
        const a = (i / 24) * Math.PI * 2;
        return <path key={i} d={`M${(100 + Math.cos(a) * 68).toFixed(2)} ${(120 + Math.sin(a) * 68).toFixed(2)}L${(100 + Math.cos(a) * 92).toFixed(2)} ${(120 + Math.sin(a) * 92).toFixed(2)}`} opacity=".45" />;
      })}
    </>
  ),
  kobyz: (
    <>
      <path d="M100 228C76 228 64 206 64 186C64 166 76 152 84 148C76 128 74 110 100 98C126 110 124 128 116 148C124 152 136 166 136 186C136 206 124 228 100 228Z" />
      <ellipse cx="100" cy="190" rx="30" ry="32" opacity=".7" />
      <path d="M100 98C100 72 102 42 92 16" />
      <path d="M96 206V40M104 206V40" opacity=".7" />
      <path d="M86 26H112M86 36H112" />
      <path d="M156 222Q186 130 156 38M156 222V38" />
    </>
  ),
  saukele: (
    <>
      <path d="M68 198L92 40H108L132 198Z" />
      <path d="M64 198H136V212H64Z" />
      {[60, 84, 108, 132, 156, 178].map((y) => (
        <path key={y} d={`M100 ${y - 7}L106 ${y}L100 ${y + 7}L94 ${y}Z`} />
      ))}
      {[72, 96, 120, 144, 168].map((y) => (
        <circle key={y} cx={(92 - (y - 40) * 0.09).toFixed(2)} cy={y} r="2.4" opacity=".7" />
      ))}
      <path d="M100 40L84 14M100 40L92 10M100 40L100 8M100 40L108 10M100 40L116 14" />
      <path d="M66 212L58 238M134 212L142 238" />
      {[218, 226, 234].map((y) => (
        <g key={y}>
          <circle cx={66 - (y - 212) * 0.3} cy={y} r="2" />
          <circle cx={134 + (y - 212) * 0.3} cy={y} r="2" />
        </g>
      ))}
      {[76, 88, 100, 112, 124].map((x) => (
        <path key={x} d={`M${x} 212V222`} opacity=".7" />
      ))}
    </>
  ),
  kamshy: (
    <>
      <path d="M36 84L92 112M30 94L86 122" />
      <path d="M44 84L38 96M58 92L52 104M72 99L66 111" opacity=".7" />
      <ellipse cx="22" cy="80" rx="14" ry="20" transform="rotate(-30 22 80)" />
      <path d="M89 117C128 134 152 170 170 220" strokeWidth="4" opacity=".35" />
      <path d="M89 117C128 134 152 170 170 220" />
      {Array.from({ length: 14 }, (_, i) => {
        const t = i / 14;
        const x = Math.round((89 + t * 80) * 100) / 100;
        const y = Math.round((117 + t * t * 100) * 100) / 100;
        return <path key={i} d={`M${(x - 3).toFixed(2)} ${(y + 3).toFixed(2)}L${(x + 3).toFixed(2)} ${(y - 3).toFixed(2)}`} opacity=".6" />;
      })}
      <path d="M170 220L164 238M170 220L170 238M170 220L176 236" />
    </>
  ),
  asyk: (
    <>
      <path d="M58 118C58 96 88 90 100 102C112 90 142 96 142 118C142 140 112 146 100 134C88 146 58 140 58 118Z" />
      <path d="M84 118C88 110 112 110 116 118" opacity=".6" />
      <path d="M26 188C26 174 44 170 52 178C60 170 78 174 78 188C78 202 60 206 52 198C44 206 26 202 26 188Z" />
      <path d="M74 200C74 186 92 182 100 190C108 182 126 186 126 200C126 214 108 218 100 210C92 218 74 214 74 200Z" />
      <path d="M122 188C122 174 140 170 148 178C156 170 174 174 174 188C174 202 156 206 148 198C140 206 122 202 122 188Z" />
      <path d="M20 222H180" opacity=".5" />
    </>
  ),
  "golden-man": (
    <>
      <path d="M62 208L100 18L138 208Z" />
      <path d="M58 208H142V220H58Z" />
      <path d="M88 192L95 70M112 192L105 70M78 192L88 92M122 192L112 92" />
      <path d="M95 70L91 80M95 70L99 80M105 70L101 80M105 70L109 80" />
      <path d="M70 186C76 176 86 176 92 182L96 174M130 186C124 176 114 176 108 182L104 174" />
      <path d="M78 178Q72 166 80 160M122 178Q128 166 120 160" opacity=".8" />
      <path d="M92 18H108M96 18V10H104V18M104 10Q112 4 114 12" />
      {[64, 76, 88, 100, 112, 124, 136].map((x) => (
        <path key={x} d={`M${x} 212V216`} />
      ))}
    </>
  ),
  ashekei: (
    <>
      <path d="M30 120C30 102 62 92 100 92C138 92 170 102 170 120V148C170 166 138 176 100 176C62 176 30 166 30 148Z" />
      <path d="M30 120C30 138 62 148 100 148C138 148 170 138 170 120" opacity=".6" />
      <rect x="78" y="132" width="44" height="40" rx="3" />
      <circle cx="100" cy="148" r="8" />
      <circle cx="88" cy="164" r="4.5" />
      <circle cx="112" cy="164" r="4.5" />
      <circle cx="150" cy="206" r="16" />
      <circle cx="150" cy="188" r="6" />
      {[44, 56, 144, 156].map((x) => (
        <path key={x} d={`M${x} 126V156`} opacity=".45" />
      ))}
    </>
  ),
  ornament: (
    <>
      <rect x="22" y="30" width="156" height="180" />
      <rect x="32" y="40" width="136" height="160" opacity=".5" />
      <g transform="translate(36 56) scale(1.28)">
        <path d="M50 92L50 60C50 40 40 28 27 30C14 32 12 50 23 55C32 58 38 48 31 42M50 60C50 40 60 28 73 30C86 32 88 50 77 55C68 58 62 48 69 42" />
      </g>
      <g transform="translate(100 120) rotate(180) translate(-64 -64) scale(1.28)" opacity=".55">
        <path d="M50 92L50 60C50 40 40 28 27 30C14 32 12 50 23 55C32 58 38 48 31 42M50 60C50 40 60 28 73 30C86 32 88 50 77 55C68 58 62 48 69 42" />
      </g>
    </>
  ),
};

export function ArtifactGlyph({ slug, ...props }: { slug: string } & SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 200 240" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      {drawings[slug] ?? drawings.ornament}
    </svg>
  );
}
