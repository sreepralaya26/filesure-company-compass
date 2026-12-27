import { useEffect, useRef } from "react";

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

// Slow domain-warped noise in cobalt, mint and tangerine that drifts toward the pointer.
const FRAG = `
precision mediump float;
uniform vec2 uRes; uniform float uTime; uniform vec2 uMouse;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
}
float fbm(vec2 p){ float v = 0.0, a = 0.5; for(int i=0;i<5;i++){ v += a*noise(p); p = p*2.03 + 7.1; a *= 0.5; } return v; }
void main(){
  vec2 uv = gl_FragCoord.xy / uRes.xy;
  vec2 p = (gl_FragCoord.xy - 0.5*uRes.xy) / uRes.y;
  float t = uTime * 0.06;
  vec2 m = (uMouse - 0.5) * vec2(uRes.x/uRes.y, 1.0);
  vec2 q = vec2(fbm(p*1.4 + t), fbm(p*1.4 - t + 4.0));
  vec2 r = vec2(fbm(p*1.8 + q*2.2 + vec2(1.7, 9.2) + t*1.3), fbm(p*1.8 + q*2.2 + vec2(8.3, 2.8) - t));
  float f = fbm(p*1.2 + r*2.4 + m*0.35);
  vec3 base = vec3(0.012, 0.025, 0.09);
  vec3 cobalt = vec3(0.17, 0.29, 1.0);
  vec3 mint = vec3(0.49, 1.0, 0.83);
  vec3 tangerine = vec3(1.0, 0.48, 0.1);
  vec3 col = base;
  col = mix(col, cobalt, smoothstep(0.35, 0.95, f) * 0.75);
  col = mix(col, tangerine, smoothstep(0.55, 1.0, r.x * f * 1.6) * 0.55);
  col = mix(col, mint, smoothstep(0.62, 1.0, r.y * q.x * 2.0) * 0.38);
  float glow = exp(-6.0 * dot(p - m, p - m));
  col += cobalt * glow * 0.22;
  col *= 0.62 * (1.0 - 0.55 * dot(uv - 0.5, uv - 0.5) * 2.0);
  col += (hash(gl_FragCoord.xy + uTime) - 0.5) * 0.025;
  gl_FragColor = vec4(col, 1.0);
}`;

/** Full-page animated shader behind everything. Decorative only. */
export function ShaderBackdrop() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl", { antialias: false, powerPreference: "low-power" });
    if (!canvas || !gl) return;

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    };
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    const prog = gl.createProgram();
    if (!vs || !fs || !prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "uRes");
    const uTime = gl.getUniformLocation(prog, "uTime");
    const uMouse = gl.getUniformLocation(prog, "uMouse");

    // Half resolution: the image is soft anyway and this keeps it cheap.
    const resize = () => {
      canvas.width = Math.max(1, Math.floor(window.innerWidth / 2));
      canvas.height = Math.max(1, Math.floor(window.innerHeight / 2));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();

    const target = { x: 0.5, y: 0.5 };
    const mouse = { x: 0.5, y: 0.5 };
    const onMove = (e: PointerEvent) => {
      target.x = e.clientX / window.innerWidth;
      target.y = 1 - e.clientY / window.innerHeight;
    };
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const draw = (now: number) => {
      mouse.x += (target.x - mouse.x) * 0.04;
      mouse.y += (target.y - mouse.y) * 0.04;
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, now / 1000);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!still) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />;
}
