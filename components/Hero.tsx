"use client";
import Image from "next/image";

const PHONE = "01008900076";

export default function Hero() {
  return (
    <section className="relative w-full" style={{ minHeight: "420px", background: "linear-gradient(135deg, #003D6B 0%, #005B9A 60%, #0078C8 100%)" }}>
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg width=\"60\" height=\"60\" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"none\" fill-rule=\"evenodd\"%3E%3Cg fill=\"%23ffffff\" fill-opacity=\"0.4\"%3E%3Cpath d=\"M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')" }}/>

      <div className="relative z-10 flex flex-col items-center justify-center text-center text-white px-4 py-16">
        <div className="mb-6">
          <Image
            src="https://properties.waterway-eg.com/wp-content/uploads/2023/07/1.png"
            alt="WaterWay Development"
            width={220}
            height={80}
            className="mx-auto drop-shadow-lg"
            priority
          />
        </div>

        <h1 className="text-3xl md:text-4xl font-bold mb-3" style={{ fontFamily: "Cairo, sans-serif" }}>
          امتلك وحدتك بأضخم مشاريع
        </h1>
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-yellow-300">
          شركة WaterWay Development
        </h2>

        <p className="text-base md:text-lg max-w-2xl mb-8 leading-relaxed opacity-90">
          هدفت شركة واتر واي منذ تأسيسها لتكون واحدة من أفضل الشركات العقارية بالسوق المصري،
          بتقديمها مشروعات ناجحة وضخمة في المجالات السكنية والتجارية والإدارية بمعايير عالمية.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href={`tel:+2${PHONE}`}
            className="flex items-center gap-2 bg-white text-blue-900 font-bold px-6 py-3 rounded-lg text-lg hover:bg-yellow-300 transition-colors"
          >
            <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
            </svg>
            {PHONE}
          </a>
          <a
            href="#main-form"
            className="bg-yellow-400 text-blue-900 font-bold px-6 py-3 rounded-lg text-lg hover:bg-yellow-300 transition-colors text-center"
          >
            سجّل بياناتك الآن
          </a>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          {[
            { href: "#northcoast", label: "The Waterway North Coast", img: "https://properties.waterway-eg.com/wp-content/uploads/2023/07/3-1024x576.jpg" },
            { href: "#theview", label: "Waterway The View", img: "https://properties.waterway-eg.com/wp-content/uploads/2023/07/2-1024x576.jpg" },
            { href: "#thewaterway", label: "The Waterway", img: "https://properties.waterway-eg.com/wp-content/uploads/2023/07/1-1024x576.jpg" },
          ].map((p) => (
            <a
              key={p.href}
              href={p.href}
              className="relative overflow-hidden rounded-xl border-2 border-white/30 hover:border-yellow-400 transition-all group"
              style={{ width: 200, height: 120 }}
            >
              <Image src={p.img} alt={p.label} fill className="object-cover group-hover:scale-105 transition-transform" />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/25 transition-colors flex items-end p-2">
                <span className="text-white text-sm font-semibold leading-tight">{p.label}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
