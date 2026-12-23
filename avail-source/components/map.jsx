'use client';
import { useEffect, useRef, useState } from 'react';
// The Google map loads only when a visitor reaches it, so it never slows the page.
export function OfficeMap({ cid, title }) {
  const box = useRef(null); const [on, setOn] = useState(false);
  useEffect(() => { const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); o.disconnect(); } }, { rootMargin: '80px' }); o.observe(box.current); return () => o.disconnect(); }, []);
  return <div className="omap" ref={box}>{on && <iframe title={title} src={`https://www.google.com/maps?cid=${cid}&hl=en&z=16&output=embed`} referrerPolicy="no-referrer-when-downgrade" allowFullScreen />}</div>;
}
