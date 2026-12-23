import GalleryGrid from '@/components/GalleryGrid';
import { Khatam } from '@/components/Icons';
import { GALLERY } from '@/lib/content';

export const metadata = {
  title: 'گالری',
  description: 'گالری تصاویر: حرم امیرالمومنین در نجف اشرف، خطاطی اسلامی، کعبه، مسجد کوفه و هنر اسلامی — همه تصاویر میزبانی مستقیم و سریع.',
};

export default function GalleryPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="page-kicker reveal">
            <Khatam size={16} />
            چشم‌اندازِ عشق
          </p>
          <h1 className="reveal">گالری</h1>
          <p className="page-lead reveal">
            حرمِ علوی، خطاطی، کاشی‌کاری و معماریِ اسلامی — همهٔ تصاویر روی همین سرور میزبانی می‌شوند؛ سریع و بدونِ فیلتر.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <GalleryGrid items={GALLERY} />
          <p className="gallery-note reveal">
            برای دیدنِ تصویرِ درشت، روی هر عکس کلیک کن؛ با کلیدِ Esc بسته می‌شود.
          </p>
        </div>
      </section>
    </>
  );
}
