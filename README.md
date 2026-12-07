# MURA — Өз тамырыңды таны.

## Жаңалықтар / Что нового

- Название сайта: **MURA** (мұра — наследие).
- **Аспаптар үні** — звуки домбры, кобыза, сыбызгы, шанкобыза и дауылпаза (синтез в браузере, `lib/instruments.ts`).
- **Мұра сынағы** — игра-викторина: `/game`.
- **Ұлы тұлғалар** — великие люди Казахстана с биографиями: `/people`. Портреты: положите фото в `public/people/` (см. README там).

## Запуск

```bash
npm install
npm run dev      # http://localhost:3000
```


*Explore. Learn. Belong.* An immersive digital heritage platform for Kazakh culture, built for the
**Smart Nomad Startup Battle — Qazaq Identity** track. Kazakh is the primary interface language;
English and Russian are supported.

## What works today (Phase 1 + 2 MVP)

| Route | What it does |
|---|---|
| `/` | Cinematic 3D hero (dombra, yurt, saukele, Golden Man headdress) with cursor-driven camera, 3-layer parallax, pointer-repelled ornament fragments, gold dust, choreographed exhibit switching, inspection mode. Then: editorial intro, pinned horizontal museum gallery, scroll-driven walk to the yurt door, timeline preview, exhibit → vocabulary → quiz, live ornament preview, guide demo, closing CTA. |
| `/museum` | Collection of 10 exhibits with category filters |
| `/museum/[slug]` | 3D viewer (orbit, zoom, reset, fullscreen, hotspots), description, history, vocabulary, quiz, related exhibits, save, sources |
| `/explore`, `/explore/yurt` | Explorable yurt interior: 8 objects, camera fly-to, discovery challenge, words saved to the dictionary |
| `/history` | Timeline from the Saka to independence |
| `/learn`, `/learn/[lesson]` | 5 lessons (intro → flashcards → matching / multiple choice / listening) + a review lesson built from your dictionary |
| `/workshop` | Ornament builder: 6 motifs, colours, symmetry, rotation, scale, medallion/tile/border, SVG + PNG export |
| `/guide` | AI Жолсерік: offline search of the verified knowledge base; Claude-grounded answers when `ANTHROPIC_API_KEY` is set |
| `/profile` | XP, levels, achievements, saved exhibits, dictionary, results, saved ornaments (guest mode, localStorage) |
| `/about` | Mission, honesty notes (what is reconstructed), roadmap |

Honesty rules built into the UI: every 3D model is labelled a digital reconstruction; the guide says when it is offline;
pronunciation audio is only offered when the device has a Kazakh voice; unfinished spaces are marked "in development".

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

```bash
npm run lint && npm run typecheck && npm run build
npm start          # production server
npm run smoke      # requests every route on a running server, expects 200 (and 404 for an unknown exhibit)
```

Optional: copy `.env.example` to `.env.local` and set `ANTHROPIC_API_KEY` to switch the guide to AI mode.

## Stack

Next.js 16 (App Router, Turbopack, Cache Components) · React 19 · TypeScript · Tailwind CSS 4 · Three.js ·
React Three Fiber · Drei · GSAP + ScrollTrigger · Lenis · Lucide · `@anthropic-ai/sdk` (server only).

## Structure

```
app/                 routes (+ app/api/guide for the optional AI endpoint)
components/hero      Hero DOM + HeroScene (single WebGL canvas)
components/home      homepage scroll sections
components/three     procedural models, materials, lighting, projected hotspot markers
components/museum    collection, artifact viewer + detail
components/explore   yurt interior
components/learning  quiz, word list, lessons
components/workshop  ornament builder
data/                typed cultural content (artifacts, history, lessons, yurt, ornaments, UI strings)
lib/                 i18n, progress store, knowledge search, speech, gsap
hooks/               media/in-view/WebGL helpers
scripts/smoke.mjs    route smoke test
```

## Performance & accessibility

Canvases only render while on screen (`frameloop` toggled by IntersectionObserver), DPR is capped and adapts via
`PerformanceMonitor`, textures are small procedural canvases, and no model files are downloaded. Reduced-motion
disables the entrance, spin/blur, float, parallax pinning and Lenis. All controls are buttons with labels; hotspots are
real DOM buttons; WebGL failure falls back to line drawings.

## Roadmap (Phase 3)

Supabase auth + cloud sync, extended AI guide, more environments (zhailau, Issyk kurgan), recorded pronunciation audio,
expert review of cultural texts, Blender-authored GLB models.

See `ASSETS.md` for asset provenance.
