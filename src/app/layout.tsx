import './globals.css';
import localFont from 'next/font/local';
import RevealObserver from '@/components/RevealObserver';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

// فونت وزیرمتن — میزبانی لوکال، بدون وابستگی به CDN خارجی
const vazirmatn = localFont({
  src: [
    { path: './fonts/Vazirmatn-Regular.woff2', weight: '400', style: 'normal' },
    { path: './fonts/Vazirmatn-Medium.woff2', weight: '500', style: 'normal' },
    { path: './fonts/Vazirmatn-SemiBold.woff2', weight: '600', style: 'normal' },
    { path: './fonts/Vazirmatn-Bold.woff2', weight: '700', style: 'normal' },
    { path: './fonts/Vazirmatn-ExtraBold.woff2', weight: '800', style: 'normal' },
    { path: './fonts/Vazirmatn-Black.woff2', weight: '900', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-vazir',
  preload: true,
});

export const metadata = {
  metadataBase: new URL('https://amiralisite.github.io/amiralmomenin/'),
  title: {
    default: 'امیرالمومنین علی (ع) | بابِ العلم',
    template: '%s | امیرالمومنین علی (ع)',
  },
  description:
    'سایتِ معرفی امیرالمومنین علی بن ابی‌طالب علیه‌السلام: زندگی‌نامه با تایم‌لاین، فضایل و مناقب، واقعهٔ غدیر و ولایت بر پایهٔ منابع مشهور، گنجینهٔ نهج‌البلاغه، شعر و سروده و گالری — پروژهٔ دانشجویی با Next.js و TypeScript.',
  keywords: ['امیرالمومنین', 'حضرت علی', 'علی بن ابیطالب', 'نهج البلاغه', 'غدیر', 'اهل بیت', 'باب العلم'],
  authors: [{ name: 'امیرعلی محمدی', url: 'https://github.com/amiraliSite' }],
  openGraph: {
    title: 'امیرالمومنین علی (ع) | بابِ العلم',
    description: 'زندگی، فضایل، غدیر و ولایت، نهج‌البلاغه، شعر و گالری — معرفی چهارده قرن نور با Next.js.',
    type: 'website',
    locale: 'fa_IR',
  },
};

export const viewport = {
  themeColor: '#080d18',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.variable}>
      <body suppressHydrationWarning>
        <noscript>
          <style>{`.reveal{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
        <RevealObserver />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
