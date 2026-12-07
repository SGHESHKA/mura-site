"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export { gsap, ScrollTrigger, useGSAP };

/** Shared motion tokens (seconds) mirroring the CSS tokens. */
export const MOTION = {
  fast: 0.18,
  base: 0.42,
  slow: 0.9,
  ease: "power3.out",
  curtain: "power4.inOut",
};
