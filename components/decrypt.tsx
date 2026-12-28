'use client';

import { useEffect, useRef } from 'react';

const GLYPHS = '!<>-_/[]{}=+*^?#01ABCDEFXZ';
const noise = (text: string, keep: number) =>
  [...text].map((c, i) => (i < keep || c === ' ' ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0])).join('');

// The original text is always present for assistive tech; animation is visual only.
export default function Decrypt({ text, delay = 0, duration = 750 }: { text: string; delay?: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    let raf = 0, start = 0;
    const run = (t: number) => {
      start ||= t;
      const keep = Math.floor(Math.max(0, (t - start - delay) / duration) * text.length);
      el.textContent = noise(text, keep);
      if (keep < text.length) raf = requestAnimationFrame(run);
    };
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { io.disconnect(); raf = requestAnimationFrame(run); }
    });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); el.textContent = text; };
  }, [text, delay, duration]);

  return <><span className="sr-only">{text}</span><span ref={ref} aria-hidden="true">{text}</span></>;
}
