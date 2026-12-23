import Link from 'next/link';
import Starfield from '@/components/Starfield';
import Counters from '@/components/Counters';
import QuoteCarousel from '@/components/QuoteCarousel';
import { Khatam, Icon } from '@/components/Icons';
import { STATS, HIGHLIGHTS, HIKMATS, POEMS } from '@/lib/content';
import { IMG } from '@/lib/images';

const SECTION_CARDS = [
  { href: '/zindigani/', img: IMG.kaba, title: 'زندگی‌نامه', desc: 'از تولد در کعبه تا شهادت در محراب — تایم‌لاینِ کامل' },
  { href: '/fazayel/', img: IMG.lantern, title: 'فضایل', desc: 'باب العلم، شجاعت، عدالت، زهد و عبادت' },
  { href: '/ghadir/', img: IMG.tiles, title: 'غدیر و ولایت', desc: 'شرحِ مستندِ واقعه بر پایهٔ منابعِ مشهورِ هر دو مکتب' },
  { href: '/nahj/', img: IMG.manuscript, title: 'نهج‌البلاغه', desc: 'گزیدهٔ حکمت‌ها، خطبه‌ها و عهدنامهٔ مالک اشتر' },
  { href: '/poems/', img: IMG.quranCalligraphy, title: 'شعر و سروده', desc: 'سروده‌هایی برای امیرالمومنین' },
  { href: '/gallery/', img: IMG.goldenDome, title: 'گالری', desc: 'حرم، خطاطی و هنرِ اسلامی — تصاویرِ سلف‌هاست' },
];

export default function HomePage() {
  return (
    <>
      {/* هیرو */}
      <section className="hero">
        <img src={IMG.najafNight} alt="حرم امیرالمومنین در نجف اشرف در شب" className="hero-bg" fetchPriority="high" />
        <div className="hero-overlay" aria-hidden="true" />
        <Starfield density={130} />
        <div className="hero-content">
          <p className="hero-kicker reveal">
            <Khatam size={16} />
            یک هزار و چهارصد سال، یک ستاره
          </p>
          <h1 className="hero-title reveal">
            <span className="hero-fa">امیرالمومنین</span>
            <span className="hero-ar">عَلِيُّ بْنُ أَبِي طَالِبٍ عَلَيْهِ السَّلَام</span>
          </h1>
          <p className="hero-lead reveal">
            نخستین مردِ ایمان‌آور، برادرِ پیامبر در لیلةالمبیت، بابِ شهرِ دانش، و قاضیِ عدالت —
            این سایت، سفری است در زندگی، کلام و میراثِ کسی که چهارده قرن است قلبِ میلیون‌ها انسان می‌تپد.
          </p>
          <div className="hero-cta reveal">
            <Link href="/zindigani/" className="btn btn-gold">
              شروعِ آشنایی
              <Icon name="arrow" size={18} />
            </Link>
            <Link href="/nahj/" className="btn btn-ghost">
              گنجینهٔ نهج‌البلاغه
            </Link>
          </div>
        </div>
        <div className="hero-scroll" aria-hidden="true">
          <Icon name="chevronDown" size={22} />
        </div>
      </section>

      {/* شعر درباره امیرالمومنین — ابتدای سایت */}
      <section className="section poem-section" id="poem">
        <div className="container">
          <div className="poem-card reveal">
            <div className="poem-head">
              <Khatam size={22} />
              <h2>شعری برای امیرالمومنین</h2>
              <Khatam size={22} />
            </div>
            <div className="poem-lines">
              {POEMS[0].lines.map((line, i) => (
                <p key={i} className={i === POEMS[0].lines.length - 1 ? 'poem-closing' : ''}>
                  {line}
                </p>
              ))}
            </div>
            <p className="poem-note">{POEMS[0].note}</p>
          </div>
        </div>
      </section>

      {/* آمار */}
      <section className="section stats-section">
        <div className="container">
          <Counters items={STATS} />
        </div>
      </section>

      {/* معرفی */}
      <section className="section intro-section">
        <div className="container">
          <div className="section-head reveal">
            <Khatam size={20} />
            <h2>چهارده قرن، یک محور</h2>
            <Khatam size={20} />
          </div>
          <p className="intro-text reveal">
            علی بن ابی‌طالب علیه‌السلام — پسر عمو و برادرِ پیامبر اکرم، همسرِ حضرت فاطمه زهرا و پدرِ
            امام حسن و امام حسین — تنها مردی که در خانهٔ کعبه زاده شد و نخستین کسی که به دعوتِ پیامبر ایمان آورد.
            در شبِ هجرت، در بسترِ پیامبر خوابید و در دههٔ بعد، در همهٔ میدان‌های نبرد پیشتاز شد.
          </p>
          <p className="intro-text reveal">
            اما آنچه او را از فراترِ تاریخ کرد، همان بود که در پنج سالِ خلافتش نشان داد: قدرت می‌تواند
            در خدمتِ ضعیفان باشد. تیغِ او برای بستنِ راهِ ستم بالا رفت و نامه‌هایش — از عهدنامهٔ مالک اشتر تا
            حکمت‌های نهج‌البلاغه — هنوز درسِ حکمرانی، ادب و حکمتِ جهان‌اند.
          </p>
          <div className="highlight-grid">
            {HIGHLIGHTS.map((h, i) => (
              <Link href={h.href} key={i} className="highlight-card reveal" style={{ transitionDelay: `${i * 80}ms` }}>
                <span className="hl-icon">
                  <Icon name={h.icon} size={26} />
                </span>
                <h3>{h.title}</h3>
                <p>{h.text}</p>
                <span className="hl-more">
                  بیشتر بدانید
                  <Icon name="arrow" size={15} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* غدیر — کارت ویژه */}
      <section className="section ghadir-strip">
        <div className="container">
          <div className="ghadir-card reveal">
            <div className="ghadir-text">
              <p className="ghadir-kicker">
                <Khatam size={16} />
                روزِ ولایت
              </p>
              <p className="quote-ar">«مَن کُنتُ مَولاهُ فَهذا عَلِيٌّ مَولاهُ»</p>
              <p className="quote-fa">«هر که من مولای اویم، این علی مولای اوست»</p>
              <p className="quote-src">صحیح مسلم، کتاب فضائل الصحابه و مسند احمد — با سندهای متعدد</p>
              <Link href="/ghadir/" className="btn btn-ghost">
                شرحِ کاملِ واقعهٔ غدیر
                <Icon name="arrow" size={17} />
              </Link>
            </div>
            <div className="ghadir-img">
              <img src={IMG.calligraphy} alt="خطاطی نام امیرالمومنین" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* چرخندهٔ کلام */}
      <section className="section quotes-section">
        <div className="container">
          <div className="section-head reveal">
            <Khatam size={20} />
            <h2>گنجینهٔ کلام</h2>
            <Khatam size={20} />
          </div>
          <div className="reveal">
            <QuoteCarousel quotes={HIKMATS.map((h) => ({ ar: h.ar, fa: h.fa, src: 'از حکمت‌های نهج‌البلاغه' }))} />
          </div>
        </div>
      </section>

      {/* نقشهٔ سایت */}
      <section className="section explore-section">
        <div className="container">
          <div className="section-head reveal">
            <Khatam size={20} />
            <h2>مسیرِ سایت</h2>
            <Khatam size={20} />
          </div>
          <div className="explore-grid">
            {SECTION_CARDS.map((s, i) => (
              <Link href={s.href} key={i} className="explore-card reveal" style={{ transitionDelay: `${(i % 3) * 80}ms` }}>
                <div className="explore-img">
                  <img src={s.img} alt={s.title} loading="lazy" />
                </div>
                <div className="explore-body">
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
