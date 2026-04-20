'use client'

import { useState } from 'react'

interface LeadFormProps {
  project?: string
  dark?: boolean
}

export default function LeadForm({ project, dark = false }: LeadFormProps) {
  const [form, setForm] = useState({ name: '', phone: '' })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, project }),
      })
      if (res.ok) {
        setStatus('success')
        setForm({ name: '', phone: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const inputClass = `w-full border rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors text-right placeholder:text-gray-400 ${
    dark
      ? 'bg-white/10 border-white/20 text-white focus:border-[var(--gold)] placeholder:text-white/50'
      : 'bg-[var(--surface)] border-[var(--border)] text-[var(--foreground)] focus:border-[var(--gold)]'
  }`

  if (status === 'success') {
    return (
      <div className="text-center py-8">
        <div className="w-14 h-14 rounded-full bg-[var(--gold)]/20 border border-[var(--gold)] flex items-center justify-center mx-auto mb-4">
          <svg className="w-7 h-7 text-[var(--gold)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <p className={`font-bold text-lg mb-1 ${dark ? 'text-white' : 'text-[var(--foreground)]'}`}>
          تم استلام طلبك بنجاح!
        </p>
        <p className={dark ? 'text-white/70 text-sm' : 'text-[var(--muted)] text-sm'}>
          سيتواصل معك فريق المبيعات قريباً
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <input
        type="text"
        placeholder="الاسم"
        required
        value={form.name}
        onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
        className={inputClass}
      />
      <input
        type="tel"
        placeholder="رقم الموبايل"
        required
        value={form.phone}
        onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
        className={inputClass}
      />
      {status === 'error' && (
        <p className="text-red-400 text-xs text-center">حدث خطأ، يرجى المحاولة مرة أخرى</p>
      )}
      <button
        type="submit"
        disabled={status === 'loading'}
        className="w-full bg-[var(--gold)] hover:bg-[var(--gold-dark)] text-[var(--navy)] font-bold py-3.5 rounded-xl text-sm transition-all duration-200 mt-1 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === 'loading' ? 'جارٍ الإرسال...' : 'تسجيل'}
      </button>
    </form>
  )
}
