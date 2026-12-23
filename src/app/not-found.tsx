import Link from 'next/link';
import { Khatam } from '@/components/Icons';

export default function NotFound() {
  return (
    <section className="section notfound">
      <div className="container">
        <div className="notfound-card reveal">
          <Khatam size={44} />
          <h1>۴۰۴ — این صفحه پیدا نشد</h1>
          <p>ستاره‌ای که دنبالش بودی در این آسمان نیست؛ برگرد به خانه — همه‌چیز آن‌جاست.</p>
          <Link href="/" className="btn btn-gold">
            بازگشت به خانه
          </Link>
        </div>
      </div>
    </section>
  );
}
