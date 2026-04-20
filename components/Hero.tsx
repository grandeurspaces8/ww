import LeadForm from './lead-form'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="https://properties.waterway-eg.com/wp-content/uploads/2023/07/3-1024x576.jpg"
        alt="واتر واي للتطوير العقاري"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-[#0A1628]/72" />

      {/* Diagonal gold accent */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[var(--gold)] to-transparent opacity-60" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full pt-32 pb-20">
        <div className="flex flex-col lg:flex-row items-center gap-16">

          {/* Text */}
          <div className="flex-1 text-right">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://properties.waterway-eg.com/wp-content/uploads/2023/07/1.png"
              alt="واتر واي"
              className="h-16 w-auto mb-8 brightness-0 invert opacity-90"
            />
            <p className="text-[var(--gold)] text-xs font-medium tracking-widest uppercase mb-4">
              شركة رائدة في التطوير العقاري
            </p>
            <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight mb-5">
              امتلك وحدتك
              <br />
              <span className="text-[var(--gold-light)]">بأضخم مشاريع واتر واي</span>
            </h1>
            <p className="text-white/75 text-lg leading-relaxed mb-8 max-w-xl">
              هدفت شركة واتر واي منذ تأسيسها لتكون واحدة من أفضل الشركات العقارية بالسوق المصري، بتقديم مشروعات ناجحة وضخمة في مختلف المجالات السكنية والتجارية والإدارية.
            </p>
            <div className="flex flex-wrap gap-6 text-sm">
              {['الساحل الشمالي', 'التجمع الخامس', 'مجمعات متكاملة'].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--gold)] inline-block" />
                  <span className="text-white/85">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Form card */}
          <div className="w-full lg:w-[380px] shrink-0">
            <div className="bg-white rounded-2xl p-7 shadow-2xl border border-[var(--border)]">
              <h3 className="text-[var(--navy)] text-xl font-bold mb-1">سجّل بياناتك</h3>
              <p className="text-[var(--muted)] text-sm mb-6">
                سيتواصل معك أحد مستشارينا في أقرب وقت ممكن
              </p>
              <LeadForm />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 inset-x-0 h-28 bg-gradient-to-t from-[var(--cream)] to-transparent" />
    </section>
  )
}
