'use client';
import { useRef, useState } from 'react';
import { motion } from 'motion/react';
// About: a suitcase of stickers. Drag them anywhere; tap one to open it.
export function Suitcase({ items }) {
  const box = useRef(null), moved = useRef(false); const [z, setZ] = useState({}); const top = useRef(1);
  return <div className="case" ref={box}><i className="handle" /><i className="strap a" /><i className="strap b" />
    {items.map(([k, t, s, href, x, y, r], i) => <motion.a key={t} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener" draggable={false} className={'stk ' + k} style={{ left: x + '%', top: y + '%', zIndex: z[i] || 0 }} initial={{ scale: 0, rotate: r * 4 }} whileInView={{ scale: 1, rotate: r }} viewport={{ once: true }} transition={{ type: 'spring', stiffness: 220, damping: 14, delay: 0.1 + i * 0.08 }} drag dragConstraints={box} dragElastic={0.12} dragMomentum whileDrag={{ scale: 1.1 }} whileHover={{ scale: 1.05 }} onPointerDown={() => { moved.current = false; setZ((o) => ({ ...o, [i]: ++top.current })); }} onDragStart={() => { moved.current = true; }} onClick={(e) => { if (moved.current) e.preventDefault(); }}><small>{s}</small><b>{t}</b></motion.a>)}</div>;
}
