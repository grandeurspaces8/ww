'use client'

import { useState, useEffect } from 'react'

const navLinks = [
  { label: 'عن الشركة', href: '#about' },
  { label: 'مشروع الساحل الشمالي', href: '#north-coast' },
  { label: 'Waterway The View', href: '#the-view' },
  { label: 'The Waterway', href: '#the-waterway' },
  { label: 'تواصل معنا', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (href: string) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 72
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#0A1628]/96 backdrop-blur-md border-b border-white/10 shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className={`max-w-7xl mx-auto px-6 flex items-center justify-between gap-6 transition-all duration-300 ${scrolled ? 'py-3' : 'py-5'}`}>

        {/* Logo */}
        <div style={{ height: scrolled ? '36px' : '44px', transition: 'height 0.3s ease' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://properties.waterway-eg.com/wp-content/uploads/2023/07/1.png"
            alt="واتر واي للتطوير"
            style={{ height: '100%', width: 'auto', display: 'block', filter: 'brightness(0) invert(1)' }}
          />
        </div>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1 flex-1 justify-center">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className={`font-medium px-3 py-1.5 rounded transition-all duration-300 whitespace-nowrap hover:text-[var(--gold)] ${
                scrolled ? 'text-xs text-white/90' : 'text-sm text-white/90'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* CTA + hamburger */}
        <div className="flex items-center gap-3">
          <a
            href="tel:+201008900076"
            className={`hidden md:flex items-center gap-2 font-semibold rounded-full bg-[var(--gold)] text-[var(--navy)] hover:bg-[var(--gold-light)] transition-all duration-300 whitespace-nowrap ${
              scrolled ? 'text-xs px-4 py-1.5' : 'text-xs px-5 py-2'
            }`}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-3.5 h-3.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
            </svg>
            اتصل بنا
          </a>

          <button
            className="md:hidden flex flex-col gap-1.5 p-1"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="القائمة"
          >
            <span className={`block w-6 h-0.5 bg-white transition-all duration-200 ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-6 h-0.5 bg-white transition-all duration-200 ${mobileOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-0.5 bg-white transition-all duration-200 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <nav className="md:hidden bg-[#0A1628]/98 border-t border-white/10 px-6 py-4 flex flex-col gap-1">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="text-right text-white/90 hover:text-[var(--gold)] text-sm font-medium py-2.5 border-b border-white/10 last:border-0 transition-colors duration-200"
            >
              {link.label}
            </button>
          ))}
          <a
            href="tel:+201008900076"
            className="mt-3 text-center text-xs font-semibold px-4 py-2.5 rounded-full bg-[var(--gold)] text-[var(--navy)] hover:bg-[var(--gold-light)] transition-colors duration-200"
          >
            اتصل بنا – 01008900076
          </a>
        </nav>
      )}
    </header>
  )
}
