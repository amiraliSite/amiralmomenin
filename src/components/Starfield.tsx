'use client';

import { useEffect, useRef } from 'react';

type Star = { x: number; y: number; r: number; phase: number; speed: number; drift: number; hue: number };
type Shoot = { x: number; y: number; vx: number; vy: number; life: number };

export default function Starfield({ density = 120 }: { density?: number }) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let raf = 0;
    let stars: Star[] = [];
    let shoot: Shoot | null = null;
    let lastShoot = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = Array.from({ length: density }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.5 + Math.random() * 1.4,
        phase: Math.random() * Math.PI * 2,
        speed: 0.4 + Math.random() * 1.2,
        drift: 0.02 + Math.random() * 0.06,
        hue: Math.random(),
      }));
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);

      for (const s of stars) {
        s.phase += 0.016 * s.speed;
        s.y += s.drift;
        if (s.y > h + 4) s.y = -4;
        const tw = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(s.phase));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle =
          s.hue > 0.7 ? `rgba(232,197,122,${tw})` : s.hue > 0.4 ? `rgba(244,221,164,${tw * 0.9})` : `rgba(236,231,219,${tw * 0.75})`;
        ctx.fill();
        if (s.r > 1.5) {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r * 3.2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(227,196,127,${tw * 0.08})`;
          ctx.fill();
        }
      }

      // شهاب‌سنگ گاه‌به‌گاه
      if (!shoot && t - lastShoot > 7000 + Math.random() * 6000) {
        lastShoot = t;
        shoot = {
          x: w * (0.15 + Math.random() * 0.7),
          y: h * 0.15 + Math.random() * h * 0.2,
          vx: -(2.2 + Math.random() * 2),
          vy: 1.1 + Math.random() * 1.2,
          life: 1,
        };
      }
      if (shoot) {
        const grad = ctx.createLinearGradient(shoot.x, shoot.y, shoot.x - shoot.vx * 14, shoot.y - shoot.vy * 14);
        grad.addColorStop(0, `rgba(244,221,164,${0.85 * shoot.life})`);
        grad.addColorStop(1, 'rgba(244,221,164,0)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(shoot.x, shoot.y);
        ctx.lineTo(shoot.x - shoot.vx * 14, shoot.y - shoot.vy * 14);
        ctx.stroke();
        shoot.x += shoot.vx;
        shoot.y += shoot.vy;
        shoot.life -= 0.012;
        if (shoot.life <= 0 || shoot.x < -40 || shoot.y > h + 40) shoot = null;
      }

      raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize);
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [density]);

  return <canvas ref={ref} className="starfield" aria-hidden="true" />;
}
