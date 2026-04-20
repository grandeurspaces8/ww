import type { Metadata } from 'next'
import { Cairo } from 'next/font/google'
import './globals.css'

const cairo = Cairo({
  subsets: ['arabic'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-cairo',
  display: 'swap',
})

const BASE_URL = 'https://waterway-eg.com'
const TITLE = 'واتر واي للتطوير العقاري | مشاريع سكنية فاخرة في مصر'
const DESCRIPTION = 'اكتشف أضخم مشاريع واتر واي للتطوير العقاري – The Waterway North Coast على الساحل الشمالي، Waterway The View والكمبوند الفاخر The Waterway بالتجمع الخامس.'

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: { default: TITLE, template: `%s | واتر واي للتطوير` },
  description: DESCRIPTION,
  keywords: ['واتر واي', 'waterway', 'الساحل الشمالي', 'التجمع الخامس', 'عقارات مصر', 'شاليهات', 'فلل', 'تاون هاوس'],
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    locale: 'ar_EG',
    url: BASE_URL,
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: 'https://properties.waterway-eg.com/wp-content/uploads/2023/07/1.png', width: 1200, height: 630 }],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${cairo.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
