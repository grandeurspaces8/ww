export default function About() {
  return (
    <section id="about" className="py-24 bg-[var(--cream)]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">

          {/* Logo visual */}
          <div className="w-full lg:w-[480px] shrink-0">
            <div className="relative rounded-2xl overflow-hidden border border-[var(--border)] shadow-lg">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://properties.waterway-eg.com/wp-content/uploads/2023/07/2-1024x576.jpg"
                alt="مشروع واتر واي"
                className="w-full h-[320px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/70 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-6 text-right">
                <p className="text-[var(--gold)] text-xs tracking-widest uppercase mb-1">Waterway Development</p>
                <p className="text-white font-bold text-lg">رؤية عقارية متكاملة منذ التأسيس</p>
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="flex-1 text-right">
            <p className="text-[var(--gold)] text-xs font-medium tracking-widest uppercase mb-4">عن الشركة</p>
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--navy)] leading-snug mb-6">
              واتر واي
              <span className="text-[var(--gold)]"> للتطوير العقاري</span>
            </h2>
            <p className="text-[var(--muted)] text-base leading-relaxed mb-4">
              هدفت شركة واتر واي منذ تأسيسها وحتى الآن لتكون واحدة من أفضل الشركات العقارية بالسوق المصري، وقد استطاعت أن تصبح هكذا بالفعل بفضل تقديمها دائمًا مشروعات ناجحة وضخمة بمختلف المجالات.
            </p>
            <p className="text-[var(--muted)] text-base leading-relaxed">
              امتلكت الشركة رؤية واضحة لتحقيق أهدافها وتقديم مشروعاتها كمجمعات متكاملة من كافة النواحي الخدمية ذات الرفاهية العالية والطابع العالمي، بالتعاون مع أمهر المهندسين والعمال في مجال البناء.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-10">
              {[
                { value: '3', unit: 'مشاريع', label: 'ضخمة ومتكاملة' },
                { value: '+20', unit: 'سنة', label: 'خبرة في السوق' },
                { value: '3', unit: 'مواقع', label: 'مميزة في مصر' },
              ].map((stat, i) => (
                <div key={i} className="bg-white border border-[var(--border)] rounded-2xl p-5 text-right hover:border-[var(--gold)] transition-all duration-300">
                  <div className="flex items-baseline gap-1 justify-end">
                    <span className="text-[var(--muted)] text-xs">{stat.unit}</span>
                    <span className="text-[var(--gold)] text-3xl font-bold">{stat.value}</span>
                  </div>
                  <p className="text-[var(--muted)] text-xs mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
