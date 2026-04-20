"use client";
import Image from "next/image";

interface Unit {
  label: string;
  img: string;
}

interface ProjectSectionProps {
  id: string;
  badgeText: string;
  title: string;
  subtitle: string;
  heroImage: string;
  units: Unit[];
  singleImg?: string;
  locationPoints: string[];
  amenities: string[];
  mapImg: string;
  bgLight?: boolean;
}

export default function ProjectSection({
  id, badgeText, title, subtitle, heroImage,
  units, singleImg, locationPoints, amenities, mapImg, bgLight
}: ProjectSectionProps) {
  const bg = bgLight ? "bg-gray-50" : "bg-white";

  return (
    <section id={id} className={`${bg} py-16 px-4`}>
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="text-center mb-10">
          <span className="inline-block bg-blue-100 text-blue-700 text-sm font-semibold px-4 py-1 rounded-full mb-4">
            {badgeText}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">{title}</h2>
          <div className="section-divider" />
          <p className="text-gray-600 text-base max-w-xl mx-auto">{subtitle}</p>
        </div>

        {/* Hero Image */}
        <div className="relative w-full rounded-2xl overflow-hidden mb-10 shadow-md" style={{ height: 360 }}>
          <Image src={heroImage} alt={title} fill className="object-cover" />
        </div>

        {/* Unit Types */}
        {units.length > 0 && (
          <div className="mb-12">
            <h3 className="text-xl font-bold text-center text-gray-800 mb-6">أنواع الوحدات المتاحة</h3>
            <div className={`grid gap-4 ${units.length === 4 ? "grid-cols-2 md:grid-cols-4" : "grid-cols-2"}`}>
              {units.map((u) => (
                <div key={u.label} className="relative rounded-xl overflow-hidden group cursor-default" style={{ height: 180 }}>
                  <Image src={u.img} alt={u.label} fill className="object-cover group-hover:scale-105 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-3">
                    <span className="text-white font-bold text-base">{u.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Single Image (for projects without unit types) */}
        {singleImg && (
          <div className="relative w-full rounded-2xl overflow-hidden mb-12 shadow-md" style={{ height: 300 }}>
            <Image src={singleImg} alt={title} fill className="object-cover" />
          </div>
        )}

        {/* Location + Amenities Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-10">
          {/* Location */}
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
              </span>
              الموقع
            </h3>
            <ul className="space-y-3">
              {locationPoints.map((p, i) => (
                <li key={i} className="flex items-start gap-2 text-gray-600 text-sm leading-relaxed">
                  <span className="mt-1 w-2 h-2 bg-blue-500 rounded-full flex-shrink-0" />
                  {p}
                </li>
              ))}
            </ul>
          </div>

          {/* Amenities */}
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              </span>
              الخدمات والمميزات
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {amenities.map((a, i) => (
                <div key={i} className="flex items-center gap-2 bg-blue-50 text-blue-800 text-sm px-3 py-2 rounded-lg">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full flex-shrink-0" />
                  {a}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Map Image */}
        <div className="relative w-full rounded-2xl overflow-hidden shadow-md" style={{ height: 280 }}>
          <Image src={mapImg} alt={`موقع ${title}`} fill className="object-cover" />
          <div className="absolute top-3 right-3 bg-white text-gray-800 text-sm font-semibold px-3 py-1 rounded-lg shadow">
            موقع المشروع
          </div>
        </div>
      </div>
    </section>
  );
}
