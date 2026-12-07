@AGENTS.md

# MURA — notes for agents

- Next.js 16 with Cache Components: read `node_modules/next/dist/docs/` before using unfamiliar APIs. Dynamic route
  pages read `params` inside a `<Suspense>` child (see `app/museum/[slug]/page.tsx`).
- All copy lives in `data/` as `{ kk, en, ru }`. Kazakh is primary; never ship placeholder text. UI strings: `data/ui.ts`,
  accessed with `useI18n().t(key)`; content with `tr(L)`.
- Progress is local-first (`lib/progress.ts`, localStorage key `tamyr.progress.v1`). Award XP through the `progress.*` helpers.
- 3D: models are procedural R3F components in `components/three/models`, registered in `models/index.tsx`
  (`MODELS` + `FRAMING`). Hotspot positions in `data/artifacts.ts` are in each model's local space.
  Hotspots use `Anchor` + `MarkerTracker` (DOM overlay) — do not use drei `<Html>` (unmount races with React 19).
- Hero motion constants mirror the GetLayers reference (`components/hero/HeroScene.tsx` top). GSAP owns timelines and
  scroll; CSS only for micro-interactions.
- Honesty: label reconstructions, keep the guide's offline mode explicit, don't invent dates/awards/stats.
  Record any new asset in `ASSETS.md`.
- Checks: `npm run lint && npm run typecheck && npm run build`, then `npm start` + `npm run smoke`.
