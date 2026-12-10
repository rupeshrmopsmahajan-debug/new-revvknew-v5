'use client';

import { useEffect, useMemo, useRef } from 'react';

const VERT = `attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}`;

const FRAG = `#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform vec3 u_colors[4];
uniform vec4 u_scene; // resolution.xy, time, seed
uniform vec4 u_look;  // scale, intensity, contrast, grain

#ifdef GL_FRAGMENT_PRECISION_HIGH
#define SEED u_scene.w
#else
// Keep hash inputs inside mediump's guaranteed range.
#define SEED mod(u_scene.w, 31.0)
#endif

float hash21(vec2 p) {
#ifndef GL_FRAGMENT_PRECISION_HIGH
  p = mod(p, 31.0);
#endif
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

// Even white noise for film grain (Dave Hoskins hash12): no visible mesh over flat areas.
float grainHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = p * 2.03 + vec2(17.0, 9.2);
    a *= 0.5;
  }
  return v;
}

vec3 palette(float x) {
  float f = clamp(x, 0.0, 1.0) * 3.0;
  vec3 col = mix(u_colors[0], u_colors[1], smoothstep(0.0, 1.0, clamp(f, 0.0, 1.0)));
  col = mix(col, u_colors[2], smoothstep(0.0, 1.0, clamp(f - 1.0, 0.0, 1.0)));
  return mix(col, u_colors[3], smoothstep(0.0, 1.0, clamp(f - 2.0, 0.0, 1.0)));
}

void main() {
  vec2 res = u_scene.xy;
  float t = u_scene.z;
  vec2 p = (gl_FragCoord.xy - 0.5 * res) / min(res.x, res.y) * u_look.x;

  float curtain = fbm(vec2(p.x * 2.0 + t * 0.15, p.y * 0.6 - t * 0.05) + SEED);
  float band = fbm(vec2(p.x * 3.5 - t * 0.1, curtain * (2.0 + u_look.y * 3.0)));
  float glow = smoothstep(0.15, 0.85, band) * (1.0 - abs(p.y) * 0.7);

  vec3 col = palette(glow);
  col = (col - 0.5) * u_look.z + 0.5;
  col += (grainHash(gl_FragCoord.xy + vec2(SEED * 17.0, SEED * 31.0)) - 0.5) * u_look.w;
  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

// Brand pink in the middle of the ramp: deep plum -> wine -> brand pink -> soft pink.
const DEFAULT_PALETTE = ['#14070e', '#6e1238', '#c92d6a', '#e8629b'];

const LOOK = {
  scale: 1.88,
  intensity: 0.27,
  contrast: 1.149,
  grain: 0.087,
  seed: 2009,
  timeScale: 1.012,
};

const STATIC_TIME = 6; // seconds into the animation used for reduced-motion users
const FRAME_MS = 1000 / 30; // a slow aurora looks identical at 30 fps and costs half the GPU
const MAX_DPR = 1.5;
const MAX_PIXELS = 1_000_000;
const PALETTE_RATE = 4; // higher = faster colour fade between palettes

function hexToRgb(hex) {
  const v = parseInt(hex.replace('#', ''), 16);
  return [((v >> 16) & 255) / 255, ((v >> 8) & 255) / 255, (v & 255) / 255];
}

const toFloats = (palette) => Float32Array.from(palette.flatMap(hexToRgb));

// Lets React StrictMode remount the same canvas without hitting a lost context.
const pendingReleases = new WeakMap();

export function ShaderBackground({ className = '', palette = DEFAULT_PALETTE }) {
  const canvasRef = useRef(null);
  const kickRef = useRef(() => {});
  const goal = useMemo(() => toFloats(palette), [palette]);
  const goalRef = useRef(goal);

  // A new palette is picked up by the running loop, which fades towards it.
  useEffect(() => {
    goalRef.current = goal;
    kickRef.current();
  }, [goal]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const pending = pendingReleases.get(canvas);
    if (pending !== undefined) window.clearTimeout(pending);
    pendingReleases.delete(canvas);

    const gl = canvas.getContext('webgl', { antialias: false, powerPreference: 'low-power' });
    if (!gl) return; // the parent's CSS gradient stays visible

    const compile = (type, source) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.warn(gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vertexShader = compile(gl.VERTEX_SHADER, VERT);
    const fragmentShader = compile(gl.FRAGMENT_SHADER, FRAG);
    const program = gl.createProgram();
    if (!vertexShader || !fragmentShader || !program) return;

    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    gl.deleteShader(vertexShader);
    gl.deleteShader(fragmentShader);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.warn(gl.getProgramInfoLog(program));
      gl.deleteProgram(program);
      return;
    }
    gl.useProgram(program);

    // One oversized triangle covers the whole canvas.
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const uScene = gl.getUniformLocation(program, 'u_scene');
    const uColors = gl.getUniformLocation(program, 'u_colors');
    const current = new Float32Array(goalRef.current); // colours on screen right now
    gl.uniform3fv(uColors, current);
    gl.uniform4f(
      gl.getUniformLocation(program, 'u_look'),
      LOOK.scale,
      LOOK.intensity,
      LOOK.contrast,
      LOOK.grain,
    );

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const start = performance.now();
    let raf = 0;
    let lastDraw = 0;
    let visible = document.visibilityState === 'visible';
    let inView = true;
    let disposed = false;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      const rawW = Math.max(1, Math.round(rect.width * dpr));
      const rawH = Math.max(1, Math.round(rect.height * dpr));
      const shrink = Math.min(1, Math.sqrt(MAX_PIXELS / (rawW * rawH)));
      const w = Math.max(1, Math.round(rawW * shrink));
      const h = Math.max(1, Math.round(rawH * shrink));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    const draw = (now) => {
      raf = 0;
      if (disposed || !visible || !inView) return;
      const animated = !reduceMotion.matches;

      if (animated && now - lastDraw < FRAME_MS - 1) {
        raf = requestAnimationFrame(draw);
        return;
      }
      const dt = lastDraw ? Math.min((now - lastDraw) / 1000, 0.1) : 1 / 60;
      lastDraw = now;

      // Fade the colours towards the goal palette (instantly for reduced motion).
      const goalColors = goalRef.current;
      const k = animated ? 1 - Math.exp(-dt * PALETTE_RATE) : 1;
      let changed = false;
      let settling = false;
      for (let i = 0; i < 12; i++) {
        const d = goalColors[i] - current[i];
        if (d === 0) continue;
        changed = true;
        current[i] = k >= 1 || Math.abs(d) < 0.002 ? goalColors[i] : current[i] + d * k;
        if (current[i] !== goalColors[i]) settling = true;
      }
      if (changed) gl.uniform3fv(uColors, current);

      resize();
      const time = animated ? ((now - start) / 1000) * LOOK.timeScale : STATIC_TIME;
      gl.uniform4f(uScene, canvas.width, canvas.height, time, LOOK.seed);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      if (animated || settling) raf = requestAnimationFrame(draw);
    };

    const request = () => {
      if (!disposed && visible && inView && raf === 0) raf = requestAnimationFrame(draw);
    };
    kickRef.current = request;

    const stop = () => {
      if (raf !== 0) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const resizeObserver = new ResizeObserver(request);
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      inView = entry?.isIntersecting ?? true;
      if (inView) request();
      else stop();
    });
    intersectionObserver.observe(canvas);

    const onVisibility = () => {
      visible = document.visibilityState === 'visible';
      if (visible) request();
      else stop();
    };
    document.addEventListener('visibilitychange', onVisibility);
    reduceMotion.addEventListener('change', request);

    // A lost context leaves a blank canvas, so the parent's CSS gradient shows instead.
    const onContextLost = (event) => {
      event.preventDefault();
      stop();
    };
    canvas.addEventListener('webglcontextlost', onContextLost);

    request();

    return () => {
      disposed = true;
      kickRef.current = () => {};
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      reduceMotion.removeEventListener('change', request);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);

      const release = window.setTimeout(() => {
        if (pendingReleases.get(canvas) !== release) return;
        pendingReleases.delete(canvas);
        gl.getExtension('WEBGL_lose_context')?.loseContext();
      }, 0);
      pendingReleases.set(canvas, release);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
      style={{ display: 'block', width: '100%', height: '100%' }}
    />
  );
}
