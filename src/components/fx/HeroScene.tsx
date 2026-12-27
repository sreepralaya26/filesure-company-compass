import { Environment, Float, Lightformer } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { CanvasTexture, DoubleSide, SRGBColorSpace, type Group } from "three";

// Scene colours mirror the --ink, --bill and --gold tokens in src/styles.css.
const INK = "#1f7a4d";
const BILL = "#5fe08a";
const GOLD = "#e2bd55";
const PAPER = "#cfe3c4";
const SERIF = '"Playfair Display", Georgia, serif';

const FOLLOW = 2.5;
const SPIN = 0.18;

function texture(w: number, h: number, paint: (ctx: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (ctx) paint(ctx);
  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

const coinFace = () =>
  texture(512, 512, (ctx) => {
    const g = ctx.createRadialGradient(200, 180, 30, 256, 256, 280);
    g.addColorStop(0, "#fff0b0");
    g.addColorStop(0.55, GOLD);
    g.addColorStop(1, "#8a6a1c");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = "#7a5c14";
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(256, 256, 226, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "#7a5c14";
    for (let i = 0; i < 48; i++) {
      const a = (i / 48) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(256 + Math.cos(a) * 200, 256 + Math.sin(a) * 200, 4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.font = `900 300px ${SERIF}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#6b4f10";
    ctx.fillText("$", 256, 272);
    ctx.fillStyle = "#fff3bf";
    ctx.fillText("$", 251, 266);
  });

const billFace = () =>
  texture(512, 220, (ctx) => {
    ctx.fillStyle = PAPER;
    ctx.fillRect(0, 0, 512, 220);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 10;
    ctx.strokeRect(12, 12, 488, 196);
    ctx.lineWidth = 2;
    ctx.strokeRect(26, 26, 460, 168);
    ctx.globalAlpha = 0.35;
    for (let i = 0; i < 14; i++) {
      ctx.beginPath();
      ctx.ellipse(256, 110, 60 + i * 4, 78 - i * 2, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.ellipse(256, 110, 56, 72, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = PAPER;
    ctx.font = `900 96px ${SERIF}`;
    ctx.fillText("$", 256, 116);
    ctx.fillStyle = INK;
    ctx.font = `900 44px ${SERIF}`;
    for (const [x, y] of [
      [78, 62],
      [434, 62],
      [78, 162],
      [434, 162],
    ] as const)
      ctx.fillText("100", x, y);
  });

function Sculpture() {
  const rig = useRef<Group>(null);
  const coin = useRef<Group>(null);
  const orbit = useRef<Group>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const coinTex = useMemo(coinFace, []);
  const billTex = useMemo(billFace, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove);
    return () => {
      window.removeEventListener("pointermove", onMove);
      coinTex.dispose();
      billTex.dispose();
    };
  }, [coinTex, billTex]);

  useFrame((_, delta) => {
    const d = Math.min(delta, 0.05);
    if (rig.current) {
      rig.current.rotation.y += (pointer.current.x * 0.6 - rig.current.rotation.y) * d * FOLLOW;
      rig.current.rotation.x += (pointer.current.y * 0.4 - rig.current.rotation.x) * d * FOLLOW;
    }
    if (coin.current) coin.current.rotation.y += d * SPIN * 3;
    if (orbit.current) orbit.current.rotation.y += d * SPIN;
  });

  const bills = useMemo(
    () =>
      Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2;
        const r = 2.35 + (i % 2) * 0.35;
        return {
          pos: [Math.cos(a) * r, Math.sin(a * 2.3) * 1.05, Math.sin(a) * r] as const,
          rot: [0.5 * Math.sin(a * 3), -a + Math.PI / 2 + 0.4, 0.35 * Math.cos(a * 2)] as const,
        };
      }),
    [],
  );

  return (
    <group ref={rig}>
      <Float speed={1.6} rotationIntensity={0.35} floatIntensity={1}>
        <group ref={coin} rotation={[0.12, 0.5, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[1.3, 1.3, 0.2, 96, 1, true]} />
            <meshStandardMaterial color={GOLD} metalness={1} roughness={0.28} side={DoubleSide} />
          </mesh>
          {[1, -1].map((side) => (
            <mesh key={side} position={[0, 0, 0.1 * side]} rotation={[0, side === 1 ? 0 : Math.PI, 0]}>
              <circleGeometry args={[1.3, 96]} />
              <meshStandardMaterial map={coinTex} metalness={0.85} roughness={0.3} envMapIntensity={1.4} />
            </mesh>
          ))}
        </group>
        <mesh rotation={[Math.PI / 2.2, 0.25, 0]}>
          <torusGeometry args={[1.95, 0.01, 12, 160]} />
          <meshBasicMaterial color={BILL} transparent opacity={0.75} />
        </mesh>
        <group ref={orbit}>
          {bills.map((b, i) => (
            <Float key={i} speed={2 + (i % 3)} rotationIntensity={0.8} floatIntensity={0.6}>
              <mesh position={b.pos} rotation={b.rot}>
                <planeGeometry args={[1.15, 0.5]} />
                <meshStandardMaterial map={billTex} roughness={0.75} metalness={0.05} side={DoubleSide} />
              </mesh>
            </Float>
          ))}
        </group>
      </Float>
    </group>
  );
}

/** Interactive 3D centrepiece for the top of the page: a gold coin circled by banknotes. Decorative only. */
export default function HeroScene() {
  const still = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return (
    <Canvas
      aria-hidden
      dpr={[1, 1.5]}
      frameloop={still ? "demand" : "always"}
      camera={{ position: [0, 0, 7.6], fov: 38 }}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight intensity={0.9} />
      <directionalLight position={[3, 4, 6]} intensity={1.6} />
      <Sculpture />
      {/* Light comes from coloured panels, so nothing is downloaded. */}
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={6} color="#ffffff" position={[4, 3, 2]} scale={[5, 5, 1]} />
        <Lightformer form="rect" intensity={6} color={GOLD} position={[-5, -1, 2]} scale={[5, 6, 1]} />
        <Lightformer form="ring" intensity={5} color="#ffffff" position={[0, 4, -4]} scale={6} />
        <Lightformer form="rect" intensity={4} color={BILL} position={[0, -5, 3]} scale={[8, 3, 1]} />
      </Environment>
    </Canvas>
  );
}
