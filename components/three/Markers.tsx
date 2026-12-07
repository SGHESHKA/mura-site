"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

/**
 * Lightweight 3D → DOM hotspot markers. Anchors live in the scene graph (so they
 * follow model transforms); the buttons are ordinary DOM in an overlay next to the
 * canvas, positioned each frame by projection. Keeps markers keyboard-accessible
 * and avoids mounting extra React roots inside the canvas.
 */
export type AnchorMap = React.RefObject<Map<string, THREE.Object3D>>;

export function Anchor({ id, position, anchors }: { id: string; position: [number, number, number]; anchors: AnchorMap }) {
  const ref = useRef<THREE.Object3D>(null);
  useEffect(() => {
    const map = anchors.current;
    const obj = ref.current;
    if (!obj) return;
    map.set(id, obj);
    return () => {
      if (map.get(id) === obj) map.delete(id);
    };
  }, [id, anchors]);
  return <object3D ref={ref} position={position} />;
}

export function MarkerTracker({ anchors, overlay }: { anchors: AnchorMap; overlay: React.RefObject<HTMLElement | null> }) {
  const { camera, size } = useThree();
  const v = useMemo(() => new THREE.Vector3(), []);
  useFrame(() => {
    const root = overlay.current;
    if (!root) return;
    root.querySelectorAll<HTMLElement>("[data-marker]").forEach((el) => {
      const a = anchors.current.get(el.dataset.marker!);
      if (!a) {
        el.style.visibility = "hidden";
        return;
      }
      a.getWorldPosition(v).project(camera);
      const behind = v.z > 1;
      el.style.visibility = behind ? "hidden" : "visible";
      el.style.transform = `translate(${(v.x * 0.5 + 0.5) * size.width}px, ${(-v.y * 0.5 + 0.5) * size.height}px) translate(-50%, -50%)`;
    });
  });
  return null;
}
