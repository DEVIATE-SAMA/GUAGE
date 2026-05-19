"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useRef, useMemo, Suspense } from "react";
import * as THREE from "three";
import { useScroll, useTransform, type MotionValue } from "framer-motion";

/* --- Building geometry (low-poly, wireframe) ---------------------------- */

function CityBlock({
  x,
  z,
  width,
  depth,
  height,
}: {
  x: number;
  z: number;
  width: number;
  depth: number;
  height: number;
}) {
  return (
    <group position={[x, height / 2, z]}>
      <mesh>
        <boxGeometry args={[width, height, depth]} />
        <meshBasicMaterial color="#050507" />
      </mesh>
      <lineSegments>
        <edgesGeometry args={[new THREE.BoxGeometry(width, height, depth)]} />
        <lineBasicMaterial color="#00F0FF" transparent opacity={0.55} />
      </lineSegments>
      {/* random window dots, sparse */}
      {Math.random() > 0.4 && (
        <mesh position={[width / 2 + 0.001, height * 0.2 * (Math.random() - 0.5), 0]}>
          <planeGeometry args={[0.08, 0.08]} />
          <meshBasicMaterial color={Math.random() > 0.6 ? "#FF2D87" : "#00F0FF"} />
        </mesh>
      )}
    </group>
  );
}

function City() {
  const blocks = useMemo(() => {
    const arr: { x: number; z: number; w: number; d: number; h: number }[] = [];
    // 6 rows × 7 cols, receding to -z
    for (let row = 0; row < 8; row++) {
      for (let col = -3; col <= 3; col++) {
        if (Math.random() < 0.15) continue; // gaps
        const x = col * 2.2 + (Math.random() - 0.5) * 0.4;
        const z = -row * 2.6 - 2;
        const w = 1.2 + Math.random() * 0.7;
        const d = 1.2 + Math.random() * 0.7;
        // Buildings taller toward center & deeper rows
        const distFromCenter = Math.abs(col);
        const h =
          1.5 +
          Math.random() * 3 +
          (row > 2 ? row * 0.4 : 0) -
          distFromCenter * 0.2;
        arr.push({ x, z, w, d, h: Math.max(1, h) });
      }
    }
    return arr;
  }, []);

  return (
    <group>
      {blocks.map((b, i) => (
        <CityBlock key={i} x={b.x} z={b.z} width={b.w} depth={b.d} height={b.h} />
      ))}
    </group>
  );
}

/* --- Tron-style grid floor --------------------------------------------- */

function GridFloor() {
  const lineGeo = useMemo(() => {
    const verts: number[] = [];
    const half = 30;
    const step = 1.5;
    for (let i = -half; i <= half; i += step) {
      verts.push(-half, 0, i, half, 0, i);
      verts.push(i, 0, -half, i, 0, half);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
    return g;
  }, []);
  return (
    <lineSegments position={[0, -0.001, 0]} geometry={lineGeo}>
      <lineBasicMaterial color="#00F0FF" transparent opacity={0.4} />
    </lineSegments>
  );
}

/* --- Distant red sun ---------------------------------------------------- */

function HorizonGlow() {
  return (
    <mesh position={[0, 1.6, -25]}>
      <circleGeometry args={[2.6, 32]} />
      <meshBasicMaterial color="#FF2641" transparent opacity={0.35} />
    </mesh>
  );
}

/* --- Camera drift + scroll dolly --------------------------------------- */

function CameraRig({ scrollY }: { scrollY: MotionValue<number> }) {
  const { camera } = useThree();
  const startZ = useRef(6);
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    // Idle drift
    const driftX = Math.sin(t * 0.12) * 0.4;
    const driftY = 1.6 + Math.sin(t * 0.08) * 0.15;
    // Scroll dolly
    const sy = scrollY.get();
    const dolly = THREE.MathUtils.clamp(sy, 0, 1) * 8;
    camera.position.set(driftX, driftY, startZ.current - dolly);
    camera.lookAt(0, 1.4, -10);
  });
  return null;
}

/* --- Top-level canvas --------------------------------------------------- */

export function HeroCanvas() {
  const { scrollYProgress } = useScroll();
  // Map first 20% of page scroll to camera dolly
  const dolly = useTransform(scrollYProgress, [0, 0.2], [0, 1]);

  return (
    <Canvas
      camera={{ position: [0, 1.6, 6], fov: 65, near: 0.1, far: 100 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 1.5]}
      className="absolute inset-0"
    >
      <color attach="background" args={["#050507"]} />
      <fog attach="fog" args={["#050507", 6, 28]} />
      <Suspense fallback={null}>
        <GridFloor />
        <City />
        <HorizonGlow />
      </Suspense>
      <CameraRig scrollY={dolly} />
    </Canvas>
  );
}
