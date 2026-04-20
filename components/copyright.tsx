export default function Copyright() {
  return (
    <footer className="bg-[var(--navy)] border-t border-white/10 py-10 pb-28">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Logo */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://properties.waterway-eg.com/wp-content/uploads/2023/07/1.png"
          alt="واتر واي"
          className="h-10 w-auto brightness-0 invert opacity-80"
        />

        {/* Center text */}
        <p className="text-white/50 text-sm text-center">
          جميع الحقوق محفوظة © واتر واي للتطوير العقاري {new Date().getFullYear()}
        </p>

        {/* Phone */}
        <a
          href="tel:+201008900076"
          className="text-[var(--gold)] hover:text-[var(--gold-light)] font-medium text-sm transition-colors"
        >
          01008900076
        </a>
      </div>
    </footer>
  )
}
