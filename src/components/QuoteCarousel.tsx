'use client';

import { useEffect, useState } from 'react';
import { Khatam } from './Icons';

type Quote = { ar?: string; fa: string; src?: string };

export default function QuoteCarousel({ quotes }: { quotes: Quote[] }) {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || quotes.length < 2) return;
    const id = setInterval(() => setIdx((i) => (i + 1) % quotes.length), 6000);
    return () => clearInterval(id);
  }, [paused, quotes.length]);

  return (
    <div
      className="quote-carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="quote-card" key={idx}>
        {quotes[idx].ar && <p className="quote-ar">{quotes[idx].ar}</p>}
        <p className="quote-fa">«{quotes[idx].fa}»</p>
        {quotes[idx].src && <p className="quote-src">{quotes[idx].src}</p>}
      </div>
      <div className="quote-dots" role="tablist" aria-label="انتخاب کلام">
        {quotes.map((_, i) => (
          <button
            key={i}
            role="tab"
            aria-selected={i === idx}
            aria-label={`کلام ${i + 1}`}
            className={`dot ${i === idx ? 'on' : ''}`}
            onClick={() => setIdx(i)}
          >
            <Khatam size={i === idx ? 16 : 12} color={i === idx ? '#e3c47f' : '#6d7788'} />
          </button>
        ))}
      </div>
    </div>
  );
}
