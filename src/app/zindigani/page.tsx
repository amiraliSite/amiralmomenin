import Link from 'next/link';
import { Khatam, Icon } from '@/components/Icons';
import { TIMELINE } from '@/lib/content';

export const metadata = {
  title: 'زندگی‌نامه',
  description: 'تایم‌لاین کامل زندگی امیرالمومنین علی علیه‌السلام: از تولد در خانه کعبه تا شهادت در محراب مسجد کوفه — بر پایه منابع مشهور هر دو مکتب.',
};

export default function ZindiganiPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="page-kicker reveal">
            <Khatam size={16} />
            تایم‌لاینِ زندگی
          </p>
          <h1 className="reveal">زندگی‌نامه</h1>
          <p className="page-lead reveal">
            از گهوارهٔ کعبه تا محرابِ کوفه — شصت‌وسه سالِ عشق، شجاعت و عدالت.
            تاریخ‌ها بر پایهٔ منابعِ مشهورِ هر دو مکتبِ اسلامی (از جمله صحیح بخاری، صحیح مسلم و مسند احمد) آمده است.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="timeline">
            {TIMELINE.map((t, i) => (
              <div className={`timeline-item reveal ${i % 2 === 1 ? 'flip' : ''}`} key={i}>
                <div className="tl-dot" aria-hidden="true">
                  <Khatam size={22} />
                </div>
                <div className="tl-card">
                  <span className="tl-year">{t.year}</span>
                  <h2>{t.title}</h2>
                  <p>{t.text}</p>
                </div>
                {t.img && (
                  <div className="tl-img">
                    <img src={t.img} alt={t.imgAlt || t.title} loading="lazy" />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="page-end reveal">
            <Link href="/fazayel/" className="btn btn-gold">
              گام بعدی: فضایل
              <Icon name="arrow" size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
