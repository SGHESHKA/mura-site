"use client";

import { Environment, Lightformer } from "@react-three/drei";

/**
 * Museum lighting: a local, procedural environment (no HDR download) with
 * a warm key light from above-left, a cool rim, and a low fill.
 */
export function Studio({ warmth = "#ffd9a0", intensity = 1 }: { warmth?: string; intensity?: number }) {
  return (
    <>
      <ambientLight intensity={0.18 * intensity} />
      <directionalLight position={[-3, 5, 4]} intensity={2.2 * intensity} color={warmth} />
      <directionalLight position={[4, 2, -3]} intensity={1.1 * intensity} color="#9fd3c0" />
      <spotLight position={[0, 6, 2]} angle={0.5} penumbra={1} intensity={30 * intensity} color="#fff1d6" />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={3} color="#fff3dc" position={[0, 5, -2]} scale={[10, 3, 1]} rotation-x={Math.PI / 2} />
        <Lightformer form="rect" intensity={2} color="#ffd59a" position={[-5, 1, 1]} scale={[3, 8, 1]} rotation-y={Math.PI / 2} />
        <Lightformer form="rect" intensity={1.2} color="#bfe7d8" position={[5, 1, -1]} scale={[3, 8, 1]} rotation-y={-Math.PI / 2} />
        <Lightformer form="ring" intensity={1.5} color="#ffffff" position={[0, 0, 6]} scale={3} />
      </Environment>
    </>
  );
}
