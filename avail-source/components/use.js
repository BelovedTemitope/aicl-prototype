'use client';
import { useEffect, useRef, useState } from 'react';
export const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
export function useStill() { const [s, set] = useState(false); useEffect(() => set(calm()), []); return s; }
// Smooth scroll progress of a section, 0 to 1. from/to = [point on the element, point on the screen], e.g. [0, .8] is "its top reaches 80% down the screen".
// Only runs while the section is near the screen.
export function useProgress(ref, from, to, draw) {
  const fn = useRef(draw); fn.current = draw;
  useEffect(() => {
    const el = ref.current, still = calm(); let v = null, id = 0, near = false;
    const goal = () => { const b = el.getBoundingClientRect(), h = innerHeight, a = b.top + b.height * from[0] - h * from[1], z = b.top + b.height * to[0] - h * to[1]; return Math.max(0, Math.min(1, a / (a - z || 1))); };
    const tick = () => { const g = goal(); v = v === null || still ? g : v + (g - v) * 0.14; if (Math.abs(g - v) < 0.0008) v = g; fn.current(v); id = v !== g && near ? requestAnimationFrame(tick) : 0; };
    const kick = () => { if (near && !id) id = requestAnimationFrame(tick); };
    const o = new IntersectionObserver(([e]) => { near = e.isIntersecting; kick(); }, { rootMargin: '20% 0px' });
    o.observe(el); addEventListener('scroll', kick, { passive: true }); addEventListener('resize', kick);
    return () => { o.disconnect(); removeEventListener('scroll', kick); removeEventListener('resize', kick); cancelAnimationFrame(id); };
  }, []);
}
