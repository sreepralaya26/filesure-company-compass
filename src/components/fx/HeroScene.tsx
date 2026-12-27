import { Environment, Float, Lightformer, MeshDistortMaterial } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import type { Group, Mesh } from "three";

// Scene colours mirror the --cobalt, --mint and --tangerine tokens in src/styles.css.
const COBALT = "#2b4bff";
const MINT = "#7cffd4";
const TANGERINE = "#ff7a1a";

const FOLLOW = 2.5;
const SPIN = 0.18;

function Sculpture() {
  const rig = useRef<Group>(null);
  const cage = useRef<Mesh>(null);
  const rings = useRef<Group>(null);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((_, delta) => {
    const d = Math.min(delta, 0.05);
    if (rig.current) {
      rig.current.rotation.y += (pointer.current.x * 0.7 - rig.current.rotation.y) * d * FOLLOW;
      rig.current.rotation.x += (pointer.current.y * 0.45 - rig.current.rotation.x) * d * FOLLOW;
    }
    if (cage.current) {
      cage.current.rotation.y += d * SPIN;
      cage.current.rotation.z += d * SPIN * 0.6;
    }
    if (rings.current) rings.current.rotation.z += d * SPIN * 1.6;
  });

  const satellites = useMemo(
    () =>
      Array.from({ length: 9 }, (_, i) => {
        const a = (i / 9) * Math.PI * 2;
        const r = 2.15 + (i % 3) * 0.28;
        return { pos: [Math.cos(a) * r, Math.sin(a * 1.7) * 0.7, Math.sin(a) * r] as const, color: i % 2 ? MINT : TANGERINE, size: 0.05 + (i % 3) * 0.025 };
      }),
    [],
  );

  return (
    <group ref={rig}>
      <Float speed={1.6} rotationIntensity={0.5} floatIntensity={1.1}>
        <mesh>
          <icosahedronGeometry args={[1.25, 24]} />
          <MeshDistortMaterial
            color={COBALT}
            distort={0.42}
            speed={1.8}
            roughness={0.12}
            metalness={0.85}
            iridescence={1}
            iridescenceIOR={1.6}
            clearcoat={1}
            envMapIntensity={1.6}
          />
        </mesh>
        <mesh ref={cage}>
          <icosahedronGeometry args={[1.85, 1]} />
          <meshBasicMaterial color={MINT} wireframe transparent opacity={0.28} />
        </mesh>
        <group ref={rings}>
          <mesh rotation={[Math.PI / 2.3, 0.3, 0]}>
            <torusGeometry args={[2.25, 0.012, 12, 160]} />
            <meshBasicMaterial color={TANGERINE} />
          </mesh>
          <mesh rotation={[Math.PI / 1.7, -0.6, 0]}>
            <torusGeometry args={[2.55, 0.008, 12, 160]} />
            <meshBasicMaterial color={MINT} transparent opacity={0.7} />
          </mesh>
          {satellites.map((s, i) => (
            <mesh key={i} position={s.pos}>
              <sphereGeometry args={[s.size, 16, 16]} />
              <meshBasicMaterial color={s.color} />
            </mesh>
          ))}
        </group>
      </Float>
    </group>
  );
}

/** Interactive 3D centrepiece for the top of the page. Decorative only. */
export default function HeroScene() {
  const still = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return (
    <Canvas
      aria-hidden
      dpr={[1, 1.5]}
      frameloop={still ? "demand" : "always"}
      camera={{ position: [0, 0, 7.2], fov: 38 }}
      gl={{ alpha: true, antialias: true }}
    >
      <Sculpture />
      {/* Light comes from coloured panels, so nothing is downloaded. */}
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={6} color={MINT} position={[4, 3, 2]} scale={[5, 5, 1]} />
        <Lightformer form="rect" intensity={7} color={TANGERINE} position={[-5, -1, 2]} scale={[5, 6, 1]} />
        <Lightformer form="ring" intensity={5} color="#ffffff" position={[0, 4, -4]} scale={6} />
        <Lightformer form="rect" intensity={4} color={COBALT} position={[0, -5, 3]} scale={[8, 3, 1]} />
      </Environment>
    </Canvas>
  );
}
