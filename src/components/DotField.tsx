"use client";

import { useEffect, useRef } from "react";
import { BRAZIL, LAND } from "./earth";

/*
  Campo de pontos em canvas 2D: uma grade de quadradinhos com um globo estático
  à direita, virado para a América do Sul (continentes reais, Natural Earth),
  e manchas discretas em volta. O Brasil é o único trecho que se mexe: uma
  onda lenta que sai do centro do país. Perto do cursor os pontos acendem.

  Desempenho:
  - pontos agrupados por intensidade: um fill() por nível, não um por ponto;
  - para de desenhar fora da tela, com a aba escondida e com o cursor parado
    (depois que a onda de fundo terminar um ciclo calmo, só redesenha a ~20 fps);
  - prefers-reduced-motion: desenha uma vez, sem animação.
*/

const GAP = 16; // distância entre pontos (px CSS)
const SIZE = 3; // lado do ponto em repouso
const RADIUS = 200; // alcance do cursor
const LEVELS = 12; // níveis de intensidade (= quantidade de fill() por quadro)
const LIT = [242, 239, 233]; // --ink: perto do cursor os pontos só acendem, sem cor

// máscaras de bits do mapa (1 grau por célula), decodificadas uma vez
const decode = (b64: string) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
let landBits: Uint8Array | null = null;
let brBits: Uint8Array | null = null;
const bit = (bits: Uint8Array, i: number) => (bits[i >> 3] >> (i & 7)) & 1;
function isLand(lon: number, lat: number) {
  landBits ??= decode(LAND);
  const x = Math.min(359, Math.max(0, Math.floor(lon + 180)));
  const y = Math.min(179, Math.max(0, Math.floor(90 - lat)));
  return bit(landBits, y * 360 + x) === 1;
}
function isBrazil(lon: number, lat: number) {
  brBits ??= decode(BRAZIL.bits);
  const x = Math.floor(lon - BRAZIL.x0), y = Math.floor(BRAZIL.y0 - lat);
  if (x < 0 || y < 0 || x >= BRAZIL.w || y >= BRAZIL.h) return false;
  return bit(brBits, y * BRAZIL.w + x) === 1;
}

const RAD = Math.PI / 180;
const LON0 = -50 * RAD, LAT0 = -14 * RAD; // centro do globo: o Brasil

function hash(x: number, y: number) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

// ruído de valor suave: dá as "manchas" que lembram um mapa
function noise(x: number, y: number) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

export default function DotField({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    // cor do Brasil no globo: --globe-accent no CSS (padrão: a cor do texto)
    const accent = (() => {
      const v = getComputedStyle(canvas).getPropertyValue("--globe-accent").trim();
      const m = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(v);
      return m ? m.slice(1).map((x) => parseInt(x, 16)) : LIT;
    })();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, cols = 0, rows = 0;
    let base = new Float32Array(0); // intensidade fixa de cada ponto (manchas e globo)
    let size = new Float32Array(0); // lado de cada ponto em repouso
    let kind = new Uint8Array(0); // 0 = fundo (respira), 1 = globo (parado), 2 = Brasil (onda)
    let ripple = new Float32Array(0); // distância de cada ponto do Brasil até o centro da onda
    const pointer = { x: -9999, y: -9999, active: false };
    const glow = { x: -9999, y: -9999, k: 0 }; // segue o cursor com suavização
    let raf = 0, visible = true, last = 0, t = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / GAP) + 1;
      rows = Math.ceil(h / GAP) + 1;
      base = new Float32Array(cols * rows);
      size = new Float32Array(cols * rows).fill(SIZE);
      kind = new Uint8Array(cols * rows);
      ripple = new Float32Array(cols * rows);

      // globo: grande e à direita no desktop, no canto de cima no celular
      const wide = w >= 900;
      const R = wide ? Math.min(h * 0.43, w * 0.28) : Math.min(w * 0.44, h * 0.22);
      const gx = wide ? w * 0.76 : w * 0.8;
      const gy = wide ? h * 0.5 : Math.max(R + 70, h * 0.2); // no celular: canto de cima, acima do título
      const globeDim = 1;
      const sin0 = Math.sin(LAT0), cos0 = Math.cos(LAT0);

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          const x = c * GAP + (r % 2 ? GAP / 2 : 0);
          const y = r * GAP;
          const dx = (x - gx) / R, dy = (y - gy) / R;
          const d2 = dx * dx + dy * dy;

          if (d2 < 1) {
            const z = Math.sqrt(1 - d2);
            // projeção ortográfica inversa: do ponto na tela para lon/lat
            const rho = Math.sqrt(d2), cc = Math.asin(rho), sc = Math.sin(cc), ccos = Math.cos(cc);
            const up = -dy;
            const lat = rho ? Math.asin(ccos * sin0 + (up * sc * cos0) / rho) : LAT0;
            const lon = LON0 + Math.atan2(dx * sc, rho * ccos * cos0 - up * sc * sin0);
            const lonD = ((lon / RAD + 540) % 360) - 180, latD = lat / RAD;
            // luz vindo do alto à esquerda
            const light = Math.max(0, -0.4 * dx - 0.45 * dy + 0.8 * z);
            let a: number;
            if (isBrazil(lonD, latD)) {
              a = 1;
              kind[i] = 2;
              size[i] = SIZE * (1.05 + 0.45 * z);
              ripple[i] = Math.hypot(lonD + 50, latD + 12);
            } else if (isLand(lonD, latD)) {
              a = 0.5 + 0.32 * light;
              kind[i] = 1;
              size[i] = SIZE * (0.85 + 0.45 * z);
            } else {
              a = 0.24 + 0.16 * light; // oceano: pontos menores, desenham a esfera
              kind[i] = 1;
              size[i] = SIZE * (0.55 + 0.3 * z);
            }
            if (d2 > 0.93) a = Math.max(a, 0.5); // contorno
            base[i] = Math.min(1, a) * globeDim;
          } else {
            const n = noise(c * 0.065, r * 0.08) * 0.75 + noise(c * 0.2 + 40, r * 0.2) * 0.25;
            // fora do globo o campo fica mais discreto, para o globo ser o assunto
            const fade = Math.min(1, (Math.sqrt(d2) - 1) * 0.6);
            const a = n > 0.52 ? 0.5 + (n - 0.52) * 2.2 : 0.12;
            base[i] = a * (0.2 + 0.36 * fade);
          }
        }
      }
      draw();
    };

    // listas de retângulos por nível, reaproveitadas a cada quadro
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const wave = reduce ? 0 : t * 0.35;
      const k = glow.k;
      const neutral: number[][] = Array.from({ length: LEVELS }, () => []);
      const brazil: number[][] = Array.from({ length: LEVELS }, () => []);
      const lit: number[][] = Array.from({ length: LEVELS }, () => []);

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          let x = c * GAP + (r % 2 ? GAP / 2 : 0);
          let y = r * GAP;
          const i = r * cols + c;
          let a = base[i];
          // onda lenta na diagonal no fundo; no Brasil, uma onda que sai do centro
          if (kind[i] === 0) a *= 0.8 + 0.2 * Math.sin((c + r) * 0.18 - wave);
          else if (kind[i] === 2) a *= 0.8 + 0.2 * Math.sin(ripple[i] * 0.32 - wave * 4);

          let near = 0;
          if (k > 0.01) {
            const dx = x - glow.x, dy = y - glow.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < RADIUS) {
              near = (1 - dist / RADIUS) ** 2 * k;
              // empurra o ponto um pouco para fora do cursor
              const push = near * 6;
              x += (dx / (dist || 1)) * push;
              y += (dy / (dist || 1)) * push;
            }
          }

          const s = size[i] + near * 2.6;
          if (near > 0.06) {
            const lvl = Math.min(LEVELS - 1, Math.floor(near * LEVELS));
            lit[lvl].push(x - s / 2, y - s / 2, s);
          } else {
            const lvl = Math.min(LEVELS - 1, Math.floor(a * LEVELS));
            if (lvl > 0) (kind[i] === 2 ? brazil : neutral)[lvl].push(x - s / 2, y - s / 2, s);
          }
        }
      }

      for (let l = 1; l < LEVELS; l++) {
        const list = neutral[l];
        if (!list.length) continue;
        ctx.fillStyle = `rgba(242,239,233,${(((l / LEVELS) ** 1.15) * 0.92).toFixed(3)})`;
        ctx.beginPath();
        for (let i = 0; i < list.length; i += 3) ctx.rect(list[i], list[i + 1], list[i + 2], list[i + 2]);
        ctx.fill();
      }
      for (let l = 1; l < LEVELS; l++) {
        const list = brazil[l];
        if (!list.length) continue;
        ctx.fillStyle = `rgba(${accent[0]},${accent[1]},${accent[2]},${(((l / LEVELS) ** 1.15) * 0.92).toFixed(3)})`;
        ctx.beginPath();
        for (let i = 0; i < list.length; i += 3) ctx.rect(list[i], list[i + 1], list[i + 2], list[i + 2]);
        ctx.fill();
      }
      for (let l = 0; l < LEVELS; l++) {
        const list = lit[l];
        if (!list.length) continue;
        ctx.fillStyle = `rgba(${LIT[0]},${LIT[1]},${LIT[2]},${(0.5 + (l / LEVELS) * 0.5).toFixed(3)})`;
        ctx.beginPath();
        for (let i = 0; i < list.length; i += 3) ctx.rect(list[i], list[i + 1], list[i + 2], list[i + 2]);
        ctx.fill();
      }
    };

    const frame = (now: number) => {
      raf = 0;
      if (!visible || document.hidden) return;
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 1 / 60;
      // sem cursor em cima, a onda de fundo basta a ~20 fps
      if (!pointer.active && glow.k < 0.01 && now - last < 48) {
        raf = requestAnimationFrame(frame);
        return;
      }
      last = now;
      t += dt;
      const follow = 1 - Math.exp(-dt / 0.12);
      if (pointer.active) {
        if (glow.k < 0.01) { glow.x = pointer.x; glow.y = pointer.y; }
        glow.x += (pointer.x - glow.x) * follow;
        glow.y += (pointer.y - glow.y) * follow;
      }
      glow.k += ((pointer.active ? 1 : 0) - glow.k) * (1 - Math.exp(-dt / 0.25));
      draw();
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (reduce || raf || !visible || document.hidden) return;
      last = 0;
      raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = pointer.y >= 0 && pointer.y <= rect.height && e.pointerType !== "touch";
    };
    const onLeave = () => { pointer.active = false; };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    io.observe(canvas);
    const onVisibility = () => start();
    document.addEventListener("visibilitychange", onVisibility);
    if (!reduce) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
    }
    resize();
    start();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
