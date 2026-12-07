import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export const metadata = {
  title: 'دکتر محمد رضایی | وکیل پایه یک دادگستری',
  description:
    'وب‌سایت شخصی دکتر محمد رضایی، وکیل پایه یک دادگستری — مشاوره و وکالت در دعاوی حقوقی، کیفری، خانواده، ملکی و تجاری.',
  openGraph: {
    title: 'دکتر محمد رضایی | وکیل پایه یک دادگستری',
    description:
      'وب‌سایت شخصی دکتر محمد رضایی، وکیل پایه یک دادگستری — مشاوره و وکالت در دعاوی حقوقی، کیفری، خانواده، ملکی و تجاری.',
    type: 'website',
    locale: 'fa_IR',
    siteName: 'دکتر محمد رضایی',
    images: [
      {
        url: '/images/blog/article-featured-cover.webp',
        width: 1386,
        height: 924,
        alt: 'تصویر نمایشی ترازوی عدالت و نمادهای حقوقی در فضای سرمه‌ای و طلایی',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'دکتر محمد رضایی | وکیل پایه یک دادگستری',
    description:
      'وب‌سایت شخصی دکتر محمد رضایی، وکیل پایه یک دادگستری — مشاوره و وکالت در دعاوی حقوقی، کیفری، خانواده، ملکی و تجاری.',
    images: ['/images/blog/article-featured-cover.webp'],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        <link
          href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css"
          rel="stylesheet"
        />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
