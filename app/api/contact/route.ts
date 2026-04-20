import { NextResponse } from 'next/server'
import { Resend } from 'resend'

export async function POST(request: Request) {
  try {
    if (!process.env.RESEND_API_KEY) {
      return NextResponse.json({ error: 'خدمة البريد غير مهيأة' }, { status: 500 })
    }
    const resend = new Resend(process.env.RESEND_API_KEY)
    const body = await request.json()
    const { name, phone, project } = body

    if (!name || !phone) {
      return NextResponse.json({ error: 'الاسم ورقم الهاتف مطلوبان' }, { status: 400 })
    }

    await resend.emails.send({
      from: 'Waterway Leads <onboarding@resend.dev>',
      to: ['nadaabdelrahman777@gmail.com'],
      subject: `Waterway | طلب جديد${project ? ` – ${project}` : ''}`,
      html: `
        <div dir="rtl" style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0A1628; color: #F8F4EE; padding: 32px; border-radius: 8px;">
          <div style="border-bottom: 2px solid #C9A96E; padding-bottom: 20px; margin-bottom: 24px;">
            <h1 style="color: #C9A96E; font-size: 22px; margin: 0;">طلب جديد – واتر واي للتطوير</h1>
          </div>
          <table style="width: 100%; border-collapse: collapse;">
            <tr style="border-bottom: 1px solid #1e2d4a;">
              <td style="padding: 12px 0; color: #8a9ab8; font-size: 14px; width: 140px;">الاسم</td>
              <td style="padding: 12px 0; font-size: 16px; font-weight: 600;">${name}</td>
            </tr>
            <tr style="border-bottom: 1px solid #1e2d4a;">
              <td style="padding: 12px 0; color: #8a9ab8; font-size: 14px;">رقم الهاتف</td>
              <td style="padding: 12px 0; font-size: 16px;">${phone}</td>
            </tr>
            ${project ? `
            <tr>
              <td style="padding: 12px 0; color: #8a9ab8; font-size: 14px;">المشروع</td>
              <td style="padding: 12px 0; font-size: 16px; color: #C9A96E; font-weight: 600;">${project}</td>
            </tr>` : ''}
          </table>
        </div>
      `,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json({ error: 'حدث خطأ أثناء إرسال الطلب' }, { status: 500 })
  }
}
