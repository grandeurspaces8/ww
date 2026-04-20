import LeadForm from './lead-form'

interface UnitType {
  name: string
  image: string
}

interface ProjectSectionProps {
  id: string
  projectNumber: string
  name: string
  nameEn: string
  tagline: string
  description: string
  coverImage: string
  location: string
  locationDetails: string[]
  amenities: string[]
  units: UnitType[]
  bgDark?: boolean
}

export default function ProjectSection({
  id,
  projectNumber,
  name,
  nameEn,
  tagline,
  description,
  coverImage,
  location,
  locationDetails,
  amenities,
  units,
  bgDark = false,
}: ProjectSectionProps) {
  const bg = bgDark ? 'bg-[var(--navy)]' : 'bg-[var(--surface)]'
  const headingColor = bgDark ? 'text-white' : 'text-[var(--navy)]'
  const textColor = bgDark ? 'text-white/70' : 'text-[var(--muted)]'
  const cardBg = bgDark ? 'bg-white/5 border-white/10 hover:border-[var(--gold)]' : 'bg-white border-[var(--border)] hover:border-[var(--gold)]'
  const cardText = bgDark ? 'text-white/80' : 'text-[var(--muted)]'

  return (
    <section id={id} className={`py-24 ${bg} relative overflow-hidden`}>
      {/* Subtle background number */}
      <div
        className="absolute top-0 left-0 text-[200px] font-black leading-none pointer-events-none select-none opacity-[0.03]"
        style={{ color: bgDark ? '#C9A96E' : '#0A1628' }}
      >
        {projectNumber}
      </div>

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-right mb-14">
          <p className="text-[var(--gold)] text-xs font-medium tracking-widest uppercase mb-3">
            مشروع {projectNumber}
          </p>
          <h2 className={`text-4xl md:text-5xl font-bold ${headingColor} leading-tight mb-3`}>
            {name}
          </h2>
          <p className={`text-lg font-medium ${bgDark ? 'text-[var(--gold-light)]' : 'text-[var(--gold-dark)]'} mb-4`}>
            {nameEn}
          </p>
          <p className={`text-base leading-relaxed max-w-2xl ${textColor}`}>
            {tagline}
          </p>
        </div>

        {/* Cover image */}
        <div className="relative rounded-2xl overflow-hidden mb-16 border border-[var(--gold)]/30 shadow-xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={coverImage}
            alt={name}
            className="w-full h-[420px] md:h-[520px] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div className="absolute bottom-0 inset-x-0 p-8 text-right">
            <p className="text-[var(--gold-light)] text-sm font-medium">{location}</p>
          </div>
        </div>

        {/* Unit types */}
        <div className="mb-16">
          <p className={`text-[var(--gold)] text-xs font-medium tracking-widest uppercase mb-6 text-right`}>
            أنواع الوحدات
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {units.map((unit, i) => (
              <div key={i} className={`rounded-2xl overflow-hidden border ${cardBg} transition-all duration-300 group`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={unit.image} alt={unit.name} className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="p-4 text-right">
                  <p className={`font-bold text-sm ${bgDark ? 'text-white' : 'text-[var(--navy)]'}`}>{unit.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Location + Amenities + Form */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Location */}
          <div className={`rounded-2xl border ${cardBg} p-7`}>
            <div className="flex items-center gap-2 mb-5 justify-end">
              <p className={`font-bold ${bgDark ? 'text-white' : 'text-[var(--navy)]'}`}>الموقع</p>
              <div className="w-8 h-8 rounded-lg bg-[var(--gold)]/20 flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4 text-[var(--gold)]">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
              </div>
            </div>
            <ul className="flex flex-col gap-3">
              {locationDetails.map((detail, i) => (
                <li key={i} className={`text-sm leading-relaxed text-right ${cardText} flex gap-2 items-start`}>
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--gold)] mt-1.5 shrink-0" />
                  {detail}
                </li>
              ))}
            </ul>
          </div>

          {/* Amenities */}
          <div className={`rounded-2xl border ${cardBg} p-7`}>
            <div className="flex items-center gap-2 mb-5 justify-end">
              <p className={`font-bold ${bgDark ? 'text-white' : 'text-[var(--navy)]'}`}>الخدمات والمميزات</p>
              <div className="w-8 h-8 rounded-lg bg-[var(--gold)]/20 flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4 text-[var(--gold)]">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                </svg>
              </div>
            </div>
            <ul className="flex flex-col gap-2">
              {amenities.map((item, i) => (
                <li key={i} className={`text-sm text-right ${cardText} flex gap-2 items-center`}>
                  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={2} className="w-3.5 h-3.5 text-[var(--gold)] shrink-0">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 10l4.5 4.5L16 6" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Lead form */}
          <div className={`rounded-2xl border ${bgDark ? 'bg-white/5 border-white/10' : 'bg-white border-[var(--border)]'} p-7`}>
            <h3 className={`font-bold text-lg mb-1 ${bgDark ? 'text-white' : 'text-[var(--navy)]'}`}>
              سجّل بياناتك
            </h3>
            <p className={`text-sm mb-5 ${textColor}`}>
              سيتواصل معك فريق المبيعات قريباً
            </p>
            <LeadForm project={name} dark={bgDark} />
          </div>
        </div>

        {/* Description block */}
        <div className={`mt-12 p-8 rounded-2xl border ${cardBg} text-right`}>
          <p className={`text-base leading-relaxed ${cardText}`}>{description}</p>
        </div>

      </div>
    </section>
  )
}
