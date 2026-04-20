import LeadForm from './lead-form'

export default function CtaForm() {
  return (
    <section
      id="contact"
      className="py-24 relative overflow-hidden"
      style={{
        backgroundImage: 'url(https://properties.waterway-eg.com/wp-content/uploads/2023/07/1-1024x576.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-[#0A1628]/80" />

      <div className="relative max-w-3xl mx-auto px-6">
        <div className="text-right mb-12">
          <p className="text-[var(--gold-light)] text-xs font-medium tracking-widest uppercase mb-3">
            للاستفسار والتواصل
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            تواصل مع قسم المبيعات
          </h2>
          <p className="text-white/70 text-base leading-relaxed">
            سجّل بياناتك الآن وسيقوم أحد أفراد قسم المبيعات بالتواصل مع حضرتك في أقرب وقت
          </p>
        </div>

        <div className="bg-white rounded-2xl p-8 md:p-10 shadow-2xl">
          <LeadForm />
        </div>

        {/* Direct call */}
        <div className="mt-8 text-center">
          <p className="text-white/60 text-sm mb-3">أو اتصل بنا مباشرة</p>
          <a
            href="tel:+201008900076"
            className="inline-flex items-center gap-3 bg-[var(--gold)] text-[var(--navy)] font-bold px-8 py-4 rounded-full hover:bg-[var(--gold-light)] transition-all duration-200 text-lg"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
            </svg>
            01008900076
          </a>
        </div>
      </div>
    </section>
  )
}
