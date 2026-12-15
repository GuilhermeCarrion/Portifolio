"use client";

import { useEffect, useRef } from "react";

/*
  Campo de pontos em canvas 2D: uma grade de quadradinhos que forma "manchas"
  (como o mapa de pontos do Moven e do DevLog) e acende perto do cursor.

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

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, cols = 0, rows = 0;
    let base = new Float32Array(0); // intensidade fixa de cada ponto (as manchas)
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
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const n = noise(c * 0.065, r * 0.08) * 0.75 + noise(c * 0.2 + 40, r * 0.2) * 0.25;
          // abaixo do limiar o ponto quase some: sobram "continentes" de pontos
          base[r * cols + c] = n > 0.52 ? 0.5 + (n - 0.52) * 2.2 : 0.12;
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
      const lit: number[][] = Array.from({ length: LEVELS }, () => []);

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          let x = c * GAP + (r % 2 ? GAP / 2 : 0);
          let y = r * GAP;
          let a = base[r * cols + c];
          // onda lenta na diagonal: o campo "respira" sem distrair
          a *= 0.8 + 0.2 * Math.sin((c + r) * 0.18 - wave);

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

          const s = SIZE + near * 2.6;
          if (near > 0.06) {
            const lvl = Math.min(LEVELS - 1, Math.floor(near * LEVELS));
            lit[lvl].push(x - s / 2, y - s / 2, s);
          } else {
            const lvl = Math.min(LEVELS - 1, Math.floor(a * LEVELS));
            if (lvl > 0) neutral[lvl].push(x - s / 2, y - s / 2, s);
          }
        }
      }

      for (let l = 1; l < LEVELS; l++) {
        const list = neutral[l];
        if (!list.length) continue;
        ctx.fillStyle = `rgba(242,239,233,${((l / LEVELS) * 0.34).toFixed(3)})`;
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
