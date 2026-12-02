"use client";

import { useEffect, useRef } from "react";

/**
 * Efeito de cursor:
 * - grade de pontinhos que acendem por onde o mouse passa e apagam em seguida (rastro);
 * - spotlight nos cards (.surface) via --spot-x / --spot-y.
 * Leve: a animação só roda enquanto há rastro; parada, não gasta nada.
 * Só roda em dispositivos com mouse e respeita prefers-reduced-motion.
 */

const SPACING = 22; // distância entre os pontinhos
const RADIUS = 90; // raio aceso em volta de cada ponto do rastro
const LIFE = 800; // ms até o rastro apagar
const MAX_TRAIL = 32;

type TrailPoint = { x: number; y: number; t: number };

export function CursorGlow() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduced.matches) return;

    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    let w = 0;
    let h = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const trail: TrailPoint[] = [];
    const lit = new Map<number, number>();
    let mx = 0;
    let my = 0;
    let raf = 0;
    let cardsDirty = false;

    const updateCards = () => {
      for (const card of document.querySelectorAll<HTMLElement>(".surface")) {
        const r = card.getBoundingClientRect();
        if (r.bottom < 0 || r.top > h) continue;
        card.style.setProperty("--spot-x", `${mx - r.left}px`);
        card.style.setProperty("--spot-y", `${my - r.top}px`);
      }
    };

    const tick = (now: number) => {
      raf = 0;
      if (cardsDirty) {
        updateCards();
        cardsDirty = false;
      }

      while (trail.length && now - trail[0].t > LIFE) trail.shift();
      ctx.clearRect(0, 0, w, h);
      if (!trail.length) return; // nada para desenhar: para o loop

      // a grade acompanha a rolagem da página
      const offY = -(window.scrollY % SPACING);
      lit.clear();
      for (const p of trail) {
        const life = 1 - (now - p.t) / LIFE;
        const i0 = Math.ceil((p.x - RADIUS) / SPACING);
        const i1 = Math.floor((p.x + RADIUS) / SPACING);
        const j0 = Math.ceil((p.y - RADIUS - offY) / SPACING);
        const j1 = Math.floor((p.y + RADIUS - offY) / SPACING);
        for (let i = i0; i <= i1; i++) {
          for (let j = j0; j <= j1; j++) {
            const d = Math.hypot(i * SPACING - p.x, j * SPACING + offY - p.y);
            if (d > RADIUS) continue;
            const v = (1 - d / RADIUS) * life;
            const key = i * 4096 + j;
            if (v > (lit.get(key) ?? 0)) lit.set(key, v);
          }
        }
      }

      for (const [key, v] of lit) {
        const i = Math.round(key / 4096);
        const j = key - i * 4096;
        const x = i * SPACING;
        const y = j * SPACING + offY;
        const s = 1.4 + v * 2;
        ctx.fillStyle = v > 0.7 ? `rgba(190,222,255,${v})` : `rgba(78,163,255,${Math.min(1, v * 1.3)})`;
        ctx.fillRect(x - s / 2, y - s / 2, s, s);
      }

      raf = requestAnimationFrame(tick);
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mx = e.clientX;
      my = e.clientY;
      const last = trail[trail.length - 1];
      if (!last || Math.hypot(mx - last.x, my - last.y) > 8) {
        trail.push({ x: mx, y: my, t: performance.now() });
        if (trail.length > MAX_TRAIL) trail.shift();
      } else {
        last.t = performance.now();
      }
      cardsDirty = true;
      document.documentElement.classList.add("cursor-active");
      schedule();
    };
    const onScroll = () => {
      cardsDirty = true;
      schedule();
    };
    const onLeave = () => document.documentElement.classList.remove("cursor-active");

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", resize);
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", resize);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.documentElement.classList.remove("cursor-active");
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className="cursor-dots" />;
}
