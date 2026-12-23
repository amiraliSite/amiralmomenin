import Link from 'next/link';
import { Khatam, Icon } from '@/components/Icons';
import { GHADIR } from '@/lib/content';
import { IMG } from '@/lib/images';

export const metadata = {
  title: 'غدیر و ولایت',
  description: 'شرح مستند واقعه غدیر خم: حدیث «من کنت مولاه فهذا علی مولاه» بر پایه صحیح مسلم و مسند احمد، آیه تبلیغ و آیه اکمال، با روایتی محترمانه از دو دیدگاه.',
};

export default function GhadirPage() {
  return (
    <>
      <section className="page-hero with-img">
        <img src={IMG.tiles} alt="" className="page-hero-bg" aria-hidden="true" />
        <div className="page-hero-overlay" aria-hidden="true" />
        <div className="container">
          <p className="page-kicker reveal">
            <Khatam size={16} />
            ۱۸ ذی‌حجه، سالِ ۱۰ هجری
          </p>
          <h1 className="reveal">غدیر و ولایت</h1>
          <p className="page-lead reveal">
            بزرگ‌ترین ابلاغِ تاریخِ اسلام در سرزمینِ غدیر خم — روایتِ مستند، با احترامِ کامل به همهٔ مکاتبِ اسلامی.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="ghadir-sections">
            {GHADIR.map((g, i) => (
              <article className="ghadir-block reveal" key={i}>
                <div className="gb-head">
                  <span className="gb-num">{String(i + 1).padStart(2, '0')}</span>
                  <h2>{g.title}</h2>
                </div>
                <p>{g.text}</p>
                {g.quote && (
                  <blockquote className="gb-quote">
                    {g.quote.ar && <p className="quote-ar">{g.quote.ar}</p>}
                    <p className="quote-fa">«{g.quote.fa}»</p>
                    {g.quote.src && <p className="quote-src">{g.quote.src}</p>}
                  </blockquote>
                )}
              </article>
            ))}
          </div>

          <div className="unite-note reveal">
            <Khatam size={22} />
            <p>
              این بخش با نگاهِ علمی و با احترامِ کامل به برادرانِ سنی‌مذهب نوشته شده است؛ اختلافِ دیدگاه،
              بخشی از پژوهشِ کلامی است — اما دشمنی و توهین، با روحِ غدیر و اخلاقِ امیرالمومنین سازگار نیست.
            </p>
          </div>

          <div className="page-end reveal">
            <Link href="/nahj/" className="btn btn-gold">
              گام بعدی: نهج‌البلاغه
              <Icon name="arrow" size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
