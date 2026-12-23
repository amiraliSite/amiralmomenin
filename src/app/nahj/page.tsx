import Link from 'next/link';
import { Khatam, Icon } from '@/components/Icons';
import { HIKMATS, NAHJ_FEATURED, MALIK_LETTER, NAHJ_INTRO } from '@/lib/content';
import { IMG } from '@/lib/images';

export const metadata = {
  title: 'نهج‌البلاغه',
  description: 'گنجینه نهج‌البلاغه: آغاز خطبه نخست، عهدنامه مالک اشتر و گزیده حکمت‌های امیرالمومنین علی علیه‌السلام با ترجمه فارسی.',
};

export default function NahjPage() {
  return (
    <>
      <section className="page-hero with-img">
        <img src={IMG.manuscript} alt="" className="page-hero-bg" aria-hidden="true" />
        <div className="page-hero-overlay" aria-hidden="true" />
        <div className="container">
          <p className="page-kicker reveal">
            <Khatam size={16} />
            پس از قرآن، اوجِ بلاغت
          </p>
          <h1 className="reveal">نهج‌البلاغه</h1>
          <p className="page-lead reveal">{NAHJ_INTRO.text}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="nahj-stats reveal">
            {NAHJ_INTRO.stats.map((s, i) => (
              <div className="nahj-stat" key={i}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>

          <article className="nahj-featured reveal">
            <div className="section-head">
              <Khatam size={20} />
              <h2>{NAHJ_FEATURED.title}</h2>
              <Khatam size={20} />
            </div>
            <blockquote className="gb-quote big">
              <p className="quote-ar">{NAHJ_FEATURED.ar}</p>
              <p className="quote-fa">«{NAHJ_FEATURED.fa}»</p>
              <p className="quote-src">{NAHJ_FEATURED.src}</p>
            </blockquote>
          </article>

          <article className="malik-card reveal">
            <div className="malik-text">
              <div className="gb-head">
                <span className="gb-num">
                  <Icon name="pen" size={22} />
                </span>
                <h2>{MALIK_LETTER.title}</h2>
              </div>
              <p>{MALIK_LETTER.text}</p>
              <blockquote className="gb-quote">
                {MALIK_LETTER.quote.ar && <p className="quote-ar">{MALIK_LETTER.quote.ar}</p>}
                <p className="quote-fa">«{MALIK_LETTER.quote.fa}»</p>
                <p className="quote-src">{MALIK_LETTER.quote.src}</p>
              </blockquote>
            </div>
            <div className="malik-img">
              <img src={IMG.quranCalligraphy} alt="هنر خوشنویسی اسلامی" loading="lazy" />
            </div>
          </article>

          <div className="section-head reveal">
            <Khatam size={20} />
            <h2>گزیدهٔ حکمت‌ها</h2>
            <Khatam size={20} />
          </div>
          <div className="hikmat-grid">
            {HIKMATS.map((h, i) => (
              <article className="hikmat-card reveal" key={i} style={{ transitionDelay: `${(i % 3) * 70}ms` }}>
                <p className="quote-ar">{h.ar}</p>
                <p className="quote-fa">«{h.fa}»</p>
                <span className="hikmat-badge">حکمت</span>
              </article>
            ))}
          </div>

          <div className="page-end reveal">
            <Link href="/poems/" className="btn btn-gold">
              گام بعدی: شعر و سروده
              <Icon name="arrow" size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
