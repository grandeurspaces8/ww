"use client";
import { useState } from "react";

interface LeadFormProps {
  id: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
}

export default function LeadForm({ id, title, subtitle, dark }: LeadFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError("يرجى تعبئة جميع الحقول");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, formId: id }),
      });
      if (res.ok) {
        setSuccess(true);
        setName("");
        setPhone("");
      } else {
        setError("حدث خطأ، يرجى المحاولة مرة أخرى");
      }
    } catch {
      setError("حدث خطأ، يرجى المحاولة مرة أخرى");
    }
    setLoading(false);
  }

  const bg = dark ? "bg-[#003D6B]" : "bg-[#EAF4FF]";
  const cardBg = dark ? "bg-white/10 backdrop-blur-sm" : "bg-white";
  const textColor = dark ? "text-white" : "text-gray-800";
  const subColor = dark ? "text-blue-100" : "text-gray-500";

  return (
    <section id={id} className={`${bg} py-14 px-4`}>
      <div className="max-w-lg mx-auto">
        <div className={`${cardBg} rounded-2xl p-8 shadow-lg`}>
          <h2 className={`text-2xl font-bold text-center mb-2 ${textColor}`}>{title}</h2>
          {subtitle && <p className={`text-sm text-center mb-6 leading-relaxed ${subColor}`}>{subtitle}</p>}

          {success ? (
            <div className="text-center py-6">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg width="32" height="32" fill="white" viewBox="0 0 24 24">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
                </svg>
              </div>
              <p className={`text-lg font-semibold ${textColor}`}>تم تسجيل بياناتك بنجاح!</p>
              <p className={`text-sm mt-1 ${subColor}`}>سيتواصل معك فريق المبيعات في أقرب وقت</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <input
                type="text"
                placeholder="الاسم"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <input
                type="tel"
                placeholder="رقم الموبايل"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
              {error && <p className="text-red-400 text-sm text-center">{error}</p>}
              <button type="submit" className="btn-primary" disabled={loading}>
                {loading ? "جاري الإرسال..." : "تسجيل"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
