"use client";

import type { ModelKey } from "@/data/types";
import { Dombra, Kobyz } from "./instruments";
import { Shanyrak, Yurt } from "./dwelling";
import { GoldenHeaddress, Jewelry, Saukele } from "./dress";
import { Asyk, Kamshy, OrnamentPanel } from "./everyday";

type ModelComponent = (p: { children?: React.ReactNode }) => React.ReactElement;

export const MODELS: Record<ModelKey, ModelComponent> = {
  dombra: Dombra,
  kobyz: Kobyz,
  yurt: Yurt,
  shanyrak: Shanyrak,
  saukele: Saukele,
  golden: GoldenHeaddress,
  jewelry: Jewelry,
  kamshy: Kamshy,
  asyk: Asyk,
  ornament: OrnamentPanel,
};

/** Per-model framing: scale applied to fit a ~3.6 unit tall frame and a resting tilt. */
export const FRAMING: Record<ModelKey, { scale: number; rotation: [number, number, number]; y?: number }> = {
  dombra: { scale: 1, rotation: [0, -0.35, 0.32] },
  kobyz: { scale: 1, rotation: [0, -0.4, 0.12] },
  yurt: { scale: 1.15, rotation: [0.28, -0.5, 0] },
  shanyrak: { scale: 1.15, rotation: [0.1, 0, 0] },
  saukele: { scale: 1.05, rotation: [0.05, -0.3, 0] },
  golden: { scale: 1.1, rotation: [0.05, -0.25, 0] },
  jewelry: { scale: 1.2, rotation: [0.1, 0, 0] },
  kamshy: { scale: 0.95, rotation: [0.2, -0.2, 0] },
  asyk: { scale: 1.2, rotation: [0.4, 0, 0] },
  ornament: { scale: 1.05, rotation: [0, -0.2, 0] },
};
