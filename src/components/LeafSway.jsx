import { useEffect, useRef, useState } from "react";
import photos from "../data/photos.json";
import useCalm from "../hooks/useCalm";

const base = import.meta.env.BASE_URL;

const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAG = `
precision mediump float;
uniform sampler2D uTex;
uniform float uTime;
uniform float uAspect;
uniform vec2 uCover;
uniform vec2 uMouse;
uniform vec2 uMouseVel;
uniform float uHover;
varying vec2 vUv;

void main() {
  // Map screen UV to image UV with object-cover + slight overscan to prevent edge clipping
  vec2 centered = (vUv - 0.5) * uCover * 0.945 + 0.5;
  // Flip Y because HTML images load top-to-bottom in WebGL without UNPACK_FLIP_Y_WEBGL
  vec2 baseUv = vec2(centered.x, 1.0 - centered.y);

  // Sample once to estimate how strongly this pixel belongs to sunlit foliage vs dark soil
  vec3 sampleBase = texture2D(uTex, clamp(baseUv, 0.002, 0.998)).rgb;
  float greenness = sampleBase.g - max(sampleBase.r, sampleBase.b) * 0.82;
  float luma = dot(sampleBase, vec3(0.299, 0.587, 0.114));
  // Soft leaf mask: soil and deep shadows stay mostly anchored while green leaves sway
  float leafMask = smoothstep(0.015, 0.12, greenness) * smoothstep(0.06, 0.28, luma);
  // Keep very bottom floor gently damped so foreground path stays grounded
  leafMask = mix(0.18, 1.0, leafMask) * smoothstep(0.0, 0.22, vUv.y);

  // 1. Mild, natural ambient breeze (multi-frequency, out-of-phase waves)
  float phaseA = baseUv.x * 5.2 + baseUv.y * 2.4;
  float phaseB = baseUv.x * 11.5 - baseUv.y * 6.8;
  float phaseC = baseUv.x * 21.0 + baseUv.y * 14.0;
  float gust = 0.65 + 0.35 * sin(uTime * 0.48 + baseUv.x * 1.4);

  vec2 ambient = vec2(
    sin(uTime * 0.95 + phaseA) * 0.0024 + sin(uTime * 1.75 + phaseB) * 0.00095 + sin(uTime * 2.9 + phaseC) * 0.00032,
    cos(uTime * 0.78 + phaseA * 0.8) * 0.0011 + cos(uTime * 1.55 + phaseB) * 0.00055
  ) * gust;

  // 2. Soft mouse-triggered breeze / rustle
  vec2 delta = vUv - uMouse;
  delta.x *= uAspect;
  float distSq = dot(delta, delta);
  float radius = 0.30;
  float field = exp(-distSq / (radius * radius)) * uHover;

  float speed = clamp(length(uMouseVel) * 2.8, 0.0, 1.0);
  // Push leaves gently in the cursor's travel direction (feels like a hand brushing air)
  vec2 push = uMouseVel * field * 0.011;
  // Subtle micro-flutter as air passes across nearby leaves
  float ripple = sin(baseUv.x * 34.0 + uTime * 3.8 + distSq * 18.0) * cos(baseUv.y * 28.0 - uTime * 3.1);
  vec2 flutter = vec2(ripple, ripple * 0.5) * field * (0.0016 + speed * 0.0034);

  // Subtle radial air parting right around cursor
  vec2 outward = distSq > 0.0001 ? normalize(delta) : vec2(0.0);
  vec2 part = vec2(outward.x / uAspect, -outward.y) * field * 0.0022 * (0.35 + speed * 0.65);

  vec2 offset = (ambient + push + flutter + part) * leafMask;
  vec2 finalUv = clamp(baseUv + offset, 0.002, 0.998);

  vec3 color = texture2D(uTex, finalUv).rgb;
  gl_FragColor = vec4(color, 1.0);
}
`;

function compile(gl, type, src) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

/**
 * Interactive WebGL leaf-sway overlay for a hero photograph.
 * Moves sunlit foliage gently in an ambient breeze and reacts organically to cursor movement.
 * Falls back cleanly to the static image underneath if WebGL is unavailable or reduced motion is on.
 */
export default function LeafSway({ name, targetRef, className = "" }) {
  const canvasRef = useRef(null);
  const calm = useCalm();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (calm) return;
    const canvas = canvasRef.current;
    const target = targetRef?.current;
    const meta = photos[name];
    if (!canvas || !target || !meta) return;

    const gl = canvas.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: false, powerPreference: "low-power" });
    if (!gl) return;

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const loc = {
      uTime: gl.getUniformLocation(prog, "uTime"),
      uAspect: gl.getUniformLocation(prog, "uAspect"),
      uCover: gl.getUniformLocation(prog, "uCover"),
      uMouse: gl.getUniformLocation(prog, "uMouse"),
      uMouseVel: gl.getUniformLocation(prog, "uMouseVel"),
      uHover: gl.getUniformLocation(prog, "uHover"),
    };

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    let imgW = meta.w;
    let imgH = meta.h;
    let disposed = false;
    let loaded = false;
    let visible = true;
    let rafId = 0;

    const state = {
      tx: 0.5,
      ty: 0.5,
      mx: 0.5,
      my: 0.5,
      vx: 0,
      vy: 0,
      lastTx: 0.5,
      lastTy: 0.5,
      hoverTarget: 0,
      hover: 0,
      hasPointer: false,
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);

      const canvasAspect = rect.width / Math.max(1, rect.height);
      const imgAspect = imgW / Math.max(1, imgH);
      let cx = 1;
      let cy = 1;
      if (canvasAspect > imgAspect) {
        cy = imgAspect / canvasAspect;
      } else {
        cx = canvasAspect / imgAspect;
      }
      gl.uniform1f(loc.uAspect, canvasAspect);
      gl.uniform2f(loc.uCover, cx, cy);
    };

    const onMove = (e) => {
      const rect = target.getBoundingClientRect();
      const nx = Math.min(1, Math.max(0, (e.clientX - rect.left) / Math.max(1, rect.width)));
      const ny = Math.min(1, Math.max(0, 1 - (e.clientY - rect.top) / Math.max(1, rect.height)));
      if (!state.hasPointer) {
        state.lastTx = nx;
        state.lastTy = ny;
        state.mx = nx;
        state.my = ny;
        state.hasPointer = true;
      }
      state.tx = nx;
      state.ty = ny;
      state.hoverTarget = 1;
    };

    const onLeave = () => {
      state.hoverTarget = 0;
      state.hasPointer = false;
    };

    const img = new Image();
    img.decoding = "async";
    const chosenWidth = window.innerWidth >= 1100 ? meta.widths[meta.widths.length - 1] : meta.widths[Math.min(1, meta.widths.length - 1)];
    img.src = `${base}images/${name}-${chosenWidth}.webp`;
    img.onload = () => {
      if (disposed) return;
      imgW = img.naturalWidth || meta.w;
      imgH = img.naturalHeight || meta.h;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      loaded = true;
      resize();
      setReady(true);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0 }
    );
    io.observe(target);

    target.addEventListener("pointermove", onMove, { passive: true });
    target.addEventListener("pointerleave", onLeave, { passive: true });

    const start = performance.now();
    const tick = (now) => {
      if (disposed) return;
      if (loaded && visible) {
        // Compute gentle pointer velocity with smooth inertia & decay
        const dx = state.tx - state.lastTx;
        const dy = state.ty - state.lastTy;
        state.lastTx = state.tx;
        state.lastTy = state.ty;

        // Note: flip dx sign so leaves lean slightly with the breeze direction
        const targetVx = Math.max(-0.45, Math.min(0.45, -dx * 16));
        const targetVy = Math.max(-0.45, Math.min(0.45, dy * 16));

        state.vx += (targetVx - state.vx) * 0.14;
        state.vy += (targetVy - state.vy) * 0.14;
        // Natural damping back to calm rest
        state.vx *= 0.94;
        state.vy *= 0.94;

        state.mx += (state.tx - state.mx) * 0.09;
        state.my += (state.ty - state.my) * 0.09;
        state.hover += (state.hoverTarget - state.hover) * 0.05;

        gl.uniform1f(loc.uTime, (now - start) * 0.001);
        gl.uniform2f(loc.uMouse, state.mx, state.my);
        gl.uniform2f(loc.uMouseVel, state.vx, state.vy);
        gl.uniform1f(loc.uHover, state.hover);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      target.removeEventListener("pointermove", onMove);
      target.removeEventListener("pointerleave", onLeave);
      gl.deleteTexture(tex);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [name, targetRef, calm]);

  if (calm) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"} ${className}`}
    />
  );
}
