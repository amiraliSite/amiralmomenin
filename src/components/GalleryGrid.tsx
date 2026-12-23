'use client';

import { useEffect, useState } from 'react';
import { Icon } from './Icons';
import type { GalleryItem } from '@/lib/content';

export default function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [open, setOpen] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <div className="gallery-grid">
        {items.map((it, i) => (
          <figure
            key={i}
            className={`gallery-item reveal ${i % 5 === 0 ? 'tall' : ''}`}
            style={{ transitionDelay: `${(i % 4) * 70}ms` }}
            onClick={() => setOpen(it)}
            tabIndex={0}
            role="button"
            aria-label={it.title}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') setOpen(it);
            }}
          >
            <img src={it.src} alt={it.title} loading="lazy" />
            <figcaption>
              <strong>{it.title}</strong>
              <span>{it.desc}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      {open && (
        <div className="lightbox" onClick={() => setOpen(null)} role="dialog" aria-modal="true" aria-label={open.title}>
          <button className="lb-close" aria-label="بستن" onClick={() => setOpen(null)}>
            <Icon name="close" size={26} />
          </button>
          <div className="lb-body" onClick={(e) => e.stopPropagation()}>
            <img src={open.src} alt={open.title} />
            <div className="lb-caption">
              <strong>{open.title}</strong>
              <p>{open.desc}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
