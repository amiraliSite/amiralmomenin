'use client';

import { useEffect, useRef, useState } from 'react';
import type { Stat } from '@/lib/content';

const faDigits = (n: number) => n.toLocaleString('fa-IR');

export default function Counters({ items }: { items: Stat[] }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [vals, setVals] = useState<number[]>(items.map(() => 0));
  const [done, setDone] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !done) {
            setDone(true);
            const t0 = performance.now();
            const dur = 1500;
            const tick = (t: number) => {
              const p = Math.min(1, (t - t0) / dur);
              const ease = 1 - Math.pow(1 - p, 3);
              setVals(items.map((it) => Math.round(it.value * ease)));
              if (p < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
            io.disconnect();
          }
        });
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="stats-grid" ref={ref}>
      {items.map((it, i) => (
        <div className="stat-card reveal" key={i} style={{ transitionDelay: `${i * 90}ms` }}>
          <span className="stat-value">
            {faDigits(vals[i] || 0)}
            {it.suffix || ''}
          </span>
          <span className="stat-label">{it.label}</span>
        </div>
      ))}
    </div>
  );
}
