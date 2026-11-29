'use client';

import { useEffect, useRef } from 'react';

// Drifting lattice (a nod to lattice-based post-quantum crypto). Glows near the cursor;
// clicks, plus an ambient pulse every few seconds, send shockwaves through it.
export default function Lattice() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d')!;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mouse = { x: -9999, y: -9999 };
    const waves: { x: number; y: number; t: number }[] = [];
    let pts: { bx: number; by: number; p: number }[] = [];
    let w = 0, h = 0, raf = 0;
    const GAP = 56, WAVE_LIFE = 2600, WAVE_SPEED = 0.55;

    function resize() {
      const dpr = Math.min(devicePixelRatio, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      pts = [];
      for (let y = -GAP; y < h + GAP; y += GAP)
        for (let x = -GAP; x < w + GAP; x += GAP)
          pts.push({ bx: x + ((y / GAP) % 2) * GAP / 2, by: y, p: Math.random() * Math.PI * 2 });
    }

    function draw(t: number) {
      ctx.clearRect(0, 0, w, h);
      while (waves.length && t - waves[0].t > WAVE_LIFE) waves.shift();

      const pos = pts.map(q => {
        let x = q.bx + Math.sin(t / 2400 + q.p) * 6, y = q.by + Math.cos(t / 2800 + q.p) * 6, glow = 0;
        for (const wv of waves) {
          const age = t - wv.t, dx = x - wv.x, dy = y - wv.y, d = Math.hypot(dx, dy) || 1;
          const band = Math.max(0, 1 - Math.abs(d - age * WAVE_SPEED) / 60) * (1 - age / WAVE_LIFE);
          x += (dx / d) * band * 18; y += (dy / d) * band * 18; glow = Math.max(glow, band);
        }
        glow = Math.max(glow, 1 - Math.hypot(x - mouse.x, y - mouse.y) / 220);
        return { x, y, glow };
      });

      // ponytail: O(n²) neighbour scan; fine for a few hundred points, use a grid lookup if GAP shrinks a lot
      for (let i = 0; i < pos.length; i++) {
        const a = pos[i];
        for (let j = i + 1; j < pos.length; j++) {
          const b = pos[j];
          if (Math.abs(a.x - b.x) > GAP * 1.4 || Math.hypot(a.x - b.x, a.y - b.y) > GAP * 1.3) continue;
          const g = Math.max(a.glow, b.glow);
          ctx.strokeStyle = g > 0 ? `rgba(212,255,63,${0.06 + g * 0.55})` : 'rgba(255,255,255,0.05)';
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
        ctx.fillStyle = a.glow > 0 ? `rgba(212,255,63,${0.3 + a.glow * 0.7})` : 'rgba(255,255,255,0.18)';
        const s = 2 + a.glow * 2;
        ctx.fillRect(a.x - s / 2, a.y - s / 2, s, s);
      }
      if (!still) raf = requestAnimationFrame(draw);
    }

    const local = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    const onMove = (e: PointerEvent) => { Object.assign(mouse, local(e)); if (still) draw(0); };
    const onDown = (e: PointerEvent) => { if (!still) waves.push({ ...local(e), t: performance.now() }); };
    const onResize = () => { resize(); if (still) draw(0); };
    const ambient = still ? 0 : window.setInterval(() => {
      if (!document.hidden) waves.push({ x: w * (0.45 + Math.random() * 0.5), y: h * (0.2 + Math.random() * 0.6), t: performance.now() });
    }, 4200);

    resize(); draw(performance.now());
    addEventListener('resize', onResize);
    addEventListener('pointermove', onMove);
    addEventListener('pointerdown', onDown);
    return () => {
      cancelAnimationFrame(raf); clearInterval(ambient);
      removeEventListener('resize', onResize); removeEventListener('pointermove', onMove); removeEventListener('pointerdown', onDown);
    };
  }, []);

  return <canvas ref={ref} className="lattice" aria-hidden="true" />;
}
