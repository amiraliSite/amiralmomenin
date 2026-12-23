import Link from 'next/link';
import { Khatam, Icon } from '@/components/Icons';
import { HIGHLIGHTS } from '@/lib/content';

export const metadata = {
  title: 'فضایل و مناقب',
  description: 'فضایل و مناقب امیرالمومنین علی علیه‌السلام: باب العلم، شجاعت، عدالت، زهد، عبادت و بلاغت — بر پایه حدیث‌های مشهور نبوی.',
};

const EXTRA = [
  {
    icon: 'moon',
    title: 'کنیهٔ ابوتراب',
    text: 'پیامبر اکرم بر پایهٔ روایتِ مشهور، او را «ابوتراب» خطاب کرد — کنیه‌ای که خودش عاشقش بود و می‌گفت بهتر از همهٔ اسم‌هاست.',
  },
  {
    icon: 'scales',
    title: 'امیر مؤمنان',
    text: 'لقبِ «امیرالمومنین» — فرماندهِ مؤمنان — با او گره خورد؛ در تاریخِ اسلام، این لقب بیش از همه با او شناخته می‌شود و عدالتِ سال‌های خلافتش، معیارِ آن شد.',
  },
  {
    icon: 'heart',
    title: 'دستِ گیرندهٔ بی‌سان',
    text: 'روایاتِ مشهورِ مفسّران از او شب‌های گمنامِ بخشش یاد می‌کنند: نان‌ها را در تاریکی به خانهٔ نیازمندان می‌برد و آیهٔ «وَالَّذینَ یُبیتونَ لِرَبِّهِم سُجَّداً وَ قِیاماً» دربارهٔ او و خانواده‌اش تفسیر شده است.',
  },
];

export default function FazayelPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="page-kicker reveal">
            <Khatam size={16} />
            مناقب و ویژگی‌ها
          </p>
          <h1 className="reveal">فضایل</h1>
          <p className="page-lead reveal">
            چرا چهارده قرن است هر جا نامِ علم و عدالت و شجاعت است، نامِ علی هم هست؟
            اینجا ستاره‌های آسمانِ مناقبِ او را می‌بینی — همه مستند به روایاتِ مشهور.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="fazayel-grid">
            {[...HIGHLIGHTS, ...EXTRA].map((f, i) => (
              <article className="fazayel-card reveal" key={i} style={{ transitionDelay: `${(i % 3) * 80}ms` }}>
                <span className="hl-icon">
                  {/* @ts-ignore */}
                  <Icon name={f.icon} size={26} />
                </span>
                <h2>{f.title}</h2>
                <p>{f.text}</p>
              </article>
            ))}
          </div>

          <div className="page-end reveal">
            <Link href="/ghadir/" className="btn btn-gold">
              گام بعدی: غدیر و ولایت
              <Icon name="arrow" size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
