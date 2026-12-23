import Link from 'next/link';
import { Khatam, Icon } from '@/components/Icons';
import { POEMS } from '@/lib/content';

export const metadata = {
  title: 'شعر و سروده',
  description: 'سروده‌هایی برای امیرالمومنین علی علیه‌السلام — شامل سروده اختصاصی سایت و غزل مشهور «علی ای همای رتبت» منسوب به مولانا.',
};

export default function PoemsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="page-kicker reveal">
            <Khatam size={16} />
            کلامِ عاشقانه
          </p>
          <h1 className="reveal">شعر و سروده</h1>
          <p className="page-lead reveal">
            وقتی قلم از عشقِ علی می‌نویسد، وزن پیدا می‌کند — اینجا سروده‌هایی برای امیرالمومنین را می‌خوانی.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="poems-wrap">
            {POEMS.map((p, i) => (
              <article className={`poem-card page-poem reveal ${i === 1 ? 'classic' : ''}`} key={i} style={{ transitionDelay: `${i * 90}ms` }}>
                <div className="poem-head">
                  <Khatam size={20} />
                  <h2>{p.title}</h2>
                  <Khatam size={20} />
                </div>
                <div className="poem-lines">
                  {p.lines.map((line, j) => (
                    <p key={j} className={i === 1 && j === p.lines.length - 1 ? '' : ''}>{line}</p>
                  ))}
                </div>
                {p.note && <p className="poem-note">{p.note}</p>}
              </article>
            ))}

            <div className="poem-closing-banner reveal">
              <span className="closing-ar">يا عَلِيّ مَدَد</span>
              <span className="closing-fa">یا علی مدّد — کلیدِ هر دعایی که بسته می‌ماند</span>
            </div>
          </div>

          <div className="page-end reveal">
            <Link href="/gallery/" className="btn btn-gold">
              گام بعدی: گالری
              <Icon name="arrow" size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
