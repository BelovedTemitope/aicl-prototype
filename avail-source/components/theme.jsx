'use client';
import { useEffect, useState } from 'react';
import { track } from '@/lib/site';
// Light, Dark or the visitor's own device setting. Saved on their device; first visit is Light (set in app/layout.jsx before the page paints).
const dark = () => matchMedia('(prefers-color-scheme:dark)');
const paint = (v) => { document.documentElement.dataset.theme = v === 'dark' || (v === 'system' && dark().matches) ? 'dark' : 'light'; };
export function ThemePicker() {
  const [v, setV] = useState('light');
  useEffect(() => { try { const s = localStorage.getItem('avail-theme'); if (s) setV(s); } catch {} }, []);
  useEffect(() => { if (v !== 'system') return; const m = dark(), f = () => paint('system'); m.addEventListener('change', f); return () => m.removeEventListener('change', f); }, [v]);
  useEffect(() => { const f = (e) => { if (e.key === 'avail-theme') { const n = e.newValue || 'light'; setV(n); paint(n); } }; addEventListener('storage', f); return () => removeEventListener('storage', f); }, []);
  const pick = (e) => { const n = e.target.value; setV(n); paint(n); try { localStorage.setItem('avail-theme', n); } catch {} track('theme', { theme: n }); };
  return <label className="theme"><span>Theme</span><select value={v} onChange={pick}><option value="light">Light</option><option value="dark">Dark</option><option value="system">Match my device</option></select></label>;
}
