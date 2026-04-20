"use client";
import Image from "next/image";

const PHONE = "01008900076";

export default function Footer() {
  return (
    <footer className="bg-[#003D6B] text-white py-10 px-4">
      <div className="max-w-5xl mx-auto text-center">
        <Image
          src="https://properties.waterway-eg.com/wp-content/uploads/2023/07/1.png"
          alt="WaterWay Development"
          width={160}
          height={55}
          className="mx-auto mb-6"
        />
        <p className="text-blue-200 text-sm mb-6 max-w-md mx-auto leading-relaxed">
          شركة واتر واي للتطوير العقاري — مشروعات سكنية وتجارية فاخرة بمعايير عالمية في أرقى مناطق مصر
        </p>
        <a
          href={`tel:+2${PHONE}`}
          className="inline-flex items-center gap-2 bg-yellow-400 text-blue-900 font-bold px-8 py-3 rounded-xl text-lg hover:bg-yellow-300 transition-colors mb-8"
        >
          <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
            <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
          </svg>
          اتصل بنا: {PHONE}
        </a>
        <div className="border-t border-white/20 pt-6">
          <p className="text-blue-300 text-xs">
            جميع الحقوق محفوظة © WaterWay Development
          </p>
        </div>
      </div>
    </footer>
  );
}
