"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { gold, motifCurves, woodTexture } from "../materials";
import { motifs } from "@/data/ornaments";

type P = { children?: React.ReactNode };

/** Two-string Kazakh dombra, ~3.6 units tall, centred on the origin. */
export function Dombra({ children }: P) {
  const g = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, -1.78);
    shape.bezierCurveTo(0.38, -1.78, 0.52, -1.5, 0.5, -1.18);
    shape.bezierCurveTo(0.48, -0.82, 0.24, -0.5, 0.09, -0.24);
    shape.lineTo(-0.09, -0.24);
    shape.bezierCurveTo(-0.24, -0.5, -0.48, -0.82, -0.5, -1.18);
    shape.bezierCurveTo(-0.52, -1.5, -0.38, -1.78, 0, -1.78);
    const body = new THREE.ExtrudeGeometry(shape, {
      depth: 0.2,
      bevelEnabled: true,
      bevelThickness: 0.1,
      bevelSize: 0.05,
      bevelSegments: 6,
      curveSegments: 48,
    });
    body.translate(0, 0, -0.1);
    const top = new THREE.ShapeGeometry(shape, 48);
    const horn = motifCurves(motifs[0].paths, 40).map((c) => new THREE.TubeGeometry(c, 40, 0.012, 6, false));
    const fretYs = Array.from({ length: 11 }, (_, i) => 1.38 - (1 - Math.pow(0.9, i)) * 3.6 * 0.5);
    const stringGeo = (x: number) => {
      const a = new THREE.Vector3(x, -1.5, 0.27);
      const b = new THREE.Vector3(x * 0.6, 1.44, 0.17);
      const len = a.distanceTo(b);
      const geo = new THREE.CylinderGeometry(0.0045, 0.0045, len, 5);
      const mid = a.clone().add(b).multiplyScalar(0.5);
      const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
      geo.applyQuaternion(q);
      geo.translate(mid.x, mid.y, mid.z);
      return geo;
    };
    return { body, top, horn, fretYs, strings: [stringGeo(-0.032), stringGeo(0.032)] };
  }, []);

  const mats = useMemo(() => {
    const dark = woodTexture("warm");
    const light = woodTexture("light");
    return {
      body: new THREE.MeshPhysicalMaterial({ map: dark, roughness: 0.42, clearcoat: 0.6, clearcoatRoughness: 0.35 }),
      top: new THREE.MeshPhysicalMaterial({ map: light, roughness: 0.5, clearcoat: 0.4, clearcoatRoughness: 0.4 }),
      neck: new THREE.MeshStandardMaterial({ map: dark, roughness: 0.5 }),
      fret: new THREE.MeshStandardMaterial({ color: "#d9c7a4", roughness: 0.6 }),
      string: new THREE.MeshStandardMaterial({ color: "#efe6d2", roughness: 0.35, metalness: 0.1 }),
      bone: new THREE.MeshStandardMaterial({ color: "#efe5cf", roughness: 0.45 }),
      gold: gold(),
    };
  }, []);

  return (
    <group>
      <mesh geometry={g.body} material={mats.body} castShadow />
      <mesh geometry={g.top} material={mats.top} position={[0, 0, 0.201]} />
      {/* ornament inlay */}
      <group position={[0, -1.08, 0.205]} scale={0.55}>
        {g.horn.map((h, i) => (
          <mesh key={i} geometry={h} material={mats.gold} />
        ))}
      </group>
      {/* sound holes */}
      {[-0.12, 0, 0.12].map((x, i) => (
        <mesh key={i} position={[x, -0.48 - Math.abs(x) * 0.4, 0.203]}>
          <circleGeometry args={[0.028, 16]} />
          <meshBasicMaterial color="#1c0f07" />
        </mesh>
      ))}
      {/* neck */}
      <mesh position={[0, 0.6, 0.1]} material={mats.neck}>
        <boxGeometry args={[0.13, 1.72, 0.1]} />
      </mesh>
      {g.fretYs.map((y, i) => (
        <mesh key={i} position={[0, y, 0.152]} material={mats.fret}>
          <boxGeometry args={[0.15, 0.012, 0.012]} />
        </mesh>
      ))}
      {/* nut + bridge */}
      <mesh position={[0, 1.45, 0.16]} material={mats.bone}>
        <boxGeometry args={[0.14, 0.03, 0.03]} />
      </mesh>
      <mesh position={[0, -1.5, 0.24]} material={mats.bone}>
        <boxGeometry args={[0.16, 0.035, 0.07]} />
      </mesh>
      {g.strings.map((sg, i) => (
        <mesh key={i} geometry={sg} material={mats.string} />
      ))}
      {/* head with pegs */}
      <group position={[0, 1.66, 0.08]} rotation={[-0.18, 0, 0]}>
        <mesh material={mats.neck}>
          <boxGeometry args={[0.16, 0.44, 0.09]} />
        </mesh>
        {[0.07, -0.08].map((y, i) => (
          <group key={i} position={[0, y, 0]}>
            <mesh rotation={[0, 0, Math.PI / 2]} material={mats.bone}>
              <cylinderGeometry args={[0.018, 0.022, 0.34, 10]} />
            </mesh>
            <mesh position={[i === 0 ? 0.18 : -0.18, 0, 0]} material={mats.bone}>
              <sphereGeometry args={[0.04, 12, 10]} />
            </mesh>
          </group>
        ))}
        <mesh position={[0, 0.24, 0]} material={mats.gold}>
          <sphereGeometry args={[0.035, 12, 10]} />
        </mesh>
      </group>
      {children}
    </group>
  );
}

/** Kyl-kobyz: bowed, skin-covered lower body, open upper body and a horsehair bow. */
export function Kobyz({ children }: P) {
  const g = useMemo(() => {
    // lower bowl as a lathe, then squashed in z
    const lower = new THREE.LatheGeometry(
      [
        new THREE.Vector2(0.01, -1.72),
        new THREE.Vector2(0.28, -1.66),
        new THREE.Vector2(0.44, -1.45),
        new THREE.Vector2(0.48, -1.15),
        new THREE.Vector2(0.4, -0.82),
        new THREE.Vector2(0.26, -0.66),
      ],
      40,
      Math.PI / 2,
      Math.PI,
    );
    // upper open ladle — back half only
    const upper = new THREE.LatheGeometry(
      [
        new THREE.Vector2(0.26, -0.66),
        new THREE.Vector2(0.38, -0.45),
        new THREE.Vector2(0.4, -0.15),
        new THREE.Vector2(0.3, 0.08),
        new THREE.Vector2(0.14, 0.2),
      ],
      32,
      Math.PI / 2,
      Math.PI,
    );
    const neckCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.15, -0.05),
      new THREE.Vector3(0, 0.7, -0.02),
      new THREE.Vector3(0, 1.2, -0.06),
      new THREE.Vector3(0, 1.5, -0.2),
      new THREE.Vector3(0, 1.62, -0.05),
    ]);
    const neck = new THREE.TubeGeometry(neckCurve, 40, 0.07, 10, false);
    const bowCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(1.0, -1.4, 0.2),
      new THREE.Vector3(1.55, -0.3, 0.2),
      new THREE.Vector3(1.0, 0.9, 0.2),
    );
    const bow = new THREE.TubeGeometry(bowCurve, 40, 0.025, 8, false);
    return { lower, upper, neck, bow };
  }, []);

  const mats = useMemo(() => {
    const wood = woodTexture("dark");
    return {
      wood: new THREE.MeshPhysicalMaterial({ map: wood, roughness: 0.45, clearcoat: 0.5, side: THREE.DoubleSide }),
      skin: new THREE.MeshStandardMaterial({ color: "#d8c29b", roughness: 0.85 }),
      hair: new THREE.MeshStandardMaterial({ color: "#e9dfca", roughness: 0.7 }),
      gold: gold(),
    };
  }, []);

  return (
    <group>
      <group scale={[1, 1, 0.75]}>
        <mesh geometry={g.lower} material={mats.wood} />
        <mesh geometry={g.upper} material={mats.wood} />
      </group>
      {/* skin face */}
      <mesh position={[0, -1.17, 0.005]} scale={[1, 1.08, 1]} material={mats.skin}>
        <circleGeometry args={[0.47, 40]} />
      </mesh>
      <mesh geometry={g.neck} material={mats.wood} />
      {/* strings */}
      {[-0.04, 0.04].map((x) => (
        <mesh key={x} position={[x, -0.2, 0.08]} material={mats.hair}>
          <cylinderGeometry args={[0.012, 0.012, 2.7, 6]} />
        </mesh>
      ))}
      <mesh position={[0, -1.4, 0.08]} material={mats.wood}>
        <boxGeometry args={[0.2, 0.06, 0.08]} />
      </mesh>
      {/* tuning pegs */}
      {[1.38, 1.52].map((y, i) => (
        <mesh key={y} position={[0, y, -0.12]} rotation={[0, 0, Math.PI / 2]} material={mats.wood}>
          <cylinderGeometry args={[0.025, 0.03, i ? 0.3 : 0.34, 8]} />
        </mesh>
      ))}
      {/* metal adornments on the upper rim */}
      {[-0.32, 0.32].map((x) => (
        <mesh key={x} position={[x, -0.2, 0.02]} material={mats.gold}>
          <sphereGeometry args={[0.035, 10, 8]} />
        </mesh>
      ))}
      {/* bow */}
      <mesh geometry={g.bow} material={mats.wood} />
      <mesh position={[1.0, -0.25, 0.2]} material={mats.hair}>
        <cylinderGeometry args={[0.008, 0.008, 2.3, 4]} />
      </mesh>
      {children}
    </group>
  );
}
