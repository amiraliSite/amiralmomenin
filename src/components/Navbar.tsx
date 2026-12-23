'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Khatam, Icon } from './Icons';

const LINKS = [
  { href: '/', label: 'خانه' },
  { href: '/zindigani/', label: 'زندگی‌نامه' },
  { href: '/fazayel/', label: 'فضایل' },
  { href: '/ghadir/', label: 'غدیر و ولایت' },
  { href: '/nahj/', label: 'نهج‌البلاغه' },
  { href: '/poems/', label: 'شعر' },
  { href: '/gallery/', label: 'گالری' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href.replace(/\/$/, '')));

  return (
    <header className={`nav ${scrolled ? 'scrolled' : ''} ${open ? 'menu-open' : ''}`}>
      <div className="nav-inner">
        <Link href="/" className="brand" aria-label="امیرالمومنین — خانه">
          <Khatam size={30} />
          <span className="brand-text">
            <strong>امیرالمومنین</strong>
            <small>عَلِيُّ بنِ ابی‌طالب علیه‌السلام</small>
          </span>
        </Link>

        <nav className={`nav-links ${open ? 'open' : ''}`} aria-label="فهرست اصلی">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={`nav-link ${isActive(l.href) ? 'active' : ''}`}>
              {l.label}
            </Link>
          ))}
        </nav>

        <button
          className="nav-burger"
          aria-label={open ? 'بستن منو' : 'باز کردن منو'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? 'close' : 'menu'} size={24} />
        </button>
      </div>
    </header>
  );
}
