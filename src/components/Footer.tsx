import Link from 'next/link';
import { Khatam } from './Icons';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-ornament" aria-hidden="true">
        <Khatam size={34} />
      </div>
      <p className="footer-quote">«مَن أعَرَفَ نَفسَهُ أعَرَفَ رَبَّه» — هر که خویش را شناخت، پروردگارش را شناخت.</p>
      <nav className="footer-links" aria-label="پیوندهای پابرگ">
        <Link href="/">خانه</Link>
        <span aria-hidden="true">·</span>
        <Link href="/zindigani/">زندگی‌نامه</Link>
        <span aria-hidden="true">·</span>
        <Link href="/fazayel/">فضایل</Link>
        <span aria-hidden="true">·</span>
        <Link href="/ghadir/">غدیر و ولایت</Link>
        <span aria-hidden="true">·</span>
        <Link href="/nahj/">نهج‌البلاغه</Link>
        <span aria-hidden="true">·</span>
        <Link href="/poems/">شعر</Link>
        <span aria-hidden="true">·</span>
        <Link href="/gallery/">گالری</Link>
      </nav>
      <p className="footer-note">
        پروژهٔ دانشجویی برای معرفی در دانشگاه — ساخته‌شده با Next.js و TypeScript · طراحی و توسعه: امیرعلی
        (<a href="https://github.com/amiraliSite" target="_blank" rel="noreferrer">github.com/amiraliSite</a>)
      </p>
    </footer>
  );
}
