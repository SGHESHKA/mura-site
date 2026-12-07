# MURA — Asset register

Every visual asset in MURA is listed here with its source, licence and reconstruction status.
**No third-party 3D models, photographs, textures or audio are used.** Nothing is hot-linked.

## 3D models

All models are **procedural Three.js geometry written in code** by the MURA team (no GLB files).
The Blender MCP server was unavailable during the build, so models were authored directly as
React Three Fiber components. They are labelled in the UI as *Цифрлық реконструкция / Digital reconstruction*
and are **not** museum scans.

| Exhibit | File | Status | Simplifications |
|---|---|---|---|
| Домбыра (dombra) | `components/three/models/instruments.tsx` → `Dombra` | Simplified reconstruction | Pear-shaped (eastern) body; 11 tied frets; inlay is a MURA ram-horn motif, not a specific historic instrument |
| Қобыз (kyl-kobyz) | `instruments.tsx` → `Kobyz` | Simplified reconstruction | Lathe-turned bowl; skin lower half, open upper half; generic bow |
| Киіз үй (yurt) | `components/three/models/dwelling.tsx` → `Yurt` | Simplified, educational cut-away | Felt removed on one side to show kerege and uyk; proportions approximate |
| Шаңырақ | `dwelling.tsx` → `Shanyrak` | Simplified reconstruction | Three arches each way; pole stubs added for context |
| Сәукеле | `components/three/models/dress.tsx` → `Saukele` | Stylised reconstruction | Plaque/coral layout generic, not copied from a specific museum piece |
| Алтын адамның бас киімі | `dress.tsx` → `GoldenHeaddress` | Stylised, simplified reconstruction | Arrows, winged horses and ibex are abstracted shapes; plate counts are illustrative |
| Ұлттық әшекейлер | `dress.tsx` → `Jewelry` | Stylised reconstruction | Generic cuff bracelet + ring with carnelian cabochons |
| Қамшы | `components/three/models/everyday.tsx` → `Kamshy` | Simplified reconstruction | Three-strand braid (real lashes often use more strands) |
| Асық | `everyday.tsx` → `Asyk` | Approximate | Deformed ellipsoid approximating a sheep astragalus |
| Қазақ ою-өрнектері | `everyday.tsx` → `OrnamentPanel` | Original composition | Felt panel built from MURA motif paths |
| Yurt interior | `components/explore/YurtInteriorScene.tsx` | Original scene | Furnishings simplified; dombra reuses the dombra model |
| Yurt exterior (scroll scene) | `components/home/YurtApproachScene.tsx` | Original scene | — |

## Textures

Generated at runtime on `<canvas>` (`components/three/materials.ts`): wood grain, felt noise,
ram-horn ornament bands, kerege lattice. Original, no external source.

## 2D illustrations and ornament

* `components/art/ArtifactGlyph.tsx` — original line drawings of each exhibit (thumbnails, gallery plates, WebGL fallback).
* `components/art/Ornament.tsx`, `data/ornaments.ts` — original vector drawings of traditional motif types
  (қошқар мүйіз, сынық мүйіз, құсмұрын, түйетабан, күн, жұлдыз). Motif *types* are traditional and in the public domain;
  these specific drawings are MURA originals.

## Fonts

* Noto Serif Display — SIL Open Font License 1.1 (Google Fonts via `next/font`, self-hosted at build).
* Manrope — SIL Open Font License 1.1 (Google Fonts via `next/font`).
Both include the cyrillic-ext subset covering Ә Ғ Қ Ң Ө Ұ Ү Һ І.

## Icons

Lucide React — ISC licence.

## Audio

None shipped. Pronunciation uses the browser's speech engine **only if** the device has a Kazakh (`kk`) voice;
otherwise the UI states that audio is not yet available.

## Cultural content sources

Texts in `data/` are written by the MURA team from public reference material. Each exhibit page lists its
sources (UNESCO Intangible Cultural Heritage inscriptions and Wikipedia articles in Kazakh/English).
Early-period dates are given as commonly cited ranges, and the UI notes that datings vary.
Before a public launch these texts should be reviewed by a museum specialist.

## Hero background

| File | Source | Status |
| --- | --- | --- |
| `public/hero/steppe.jpg` | Image supplied by the MURA team (steppe, yurt, riders, petroglyph stone, helmet) | Decorative background of the History page (`/history`); scroll, era and pointer parallax in `components/history/Timeline.tsx` |

## Instrument sounds

| Sound | Source | Status |
| --- | --- | --- |
| Домбыра, қылқобыз, сыбызғы, шаңқобыз, дауылпаз | `lib/instruments.ts` — synthesised in the browser with the Web Audio API (Karplus–Strong string, bowed sawtooth with formants, breath noise, jaw-harp formant sweep, pitched drum) | Approximation, labelled in the UI as "not a recording". No audio files are shipped. |
| Tunes | Short original practice phrases written for MURA | Not transcriptions of specific küys |

## Great figures (`data/people.ts`)

Biographies are written by the MURA team from public reference material (Wikipedia links on each page).
No photographs are shipped with the code. `components/people/Portrait.tsx` looks for `public/people/<slug>.jpg`
(or the `photo` path set in `data/people.ts`) and shows it automatically; until a file exists, an ornamental
medallion (initials + horn motif, drawn in code) is shown. File names are listed in `public/people/README.txt`.
Record the author and licence of every portrait added here:

| Person | File | Author / source | Licence |
| --- | --- | --- | --- |
