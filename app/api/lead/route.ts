import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

const RECIPIENT_EMAIL = "nadaabdelrahman777@gmail.com";

export async function POST(req: NextRequest) {
  try {
    const { name, phone, formId } = await req.json();

    if (!name || !phone) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    // Configure your SMTP here (example using Gmail SMTP)
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: Number(process.env.SMTP_PORT) || 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `"WaterWay Landing" <${process.env.SMTP_USER}>`,
      to: RECIPIENT_EMAIL,
      subject: `🏠 ليد جديد - WaterWay Development`,
      html: `
        <div dir="rtl" style="font-family: Arial, sans-serif; max-width: 500px; margin: 0 auto; border: 1px solid #ddd; border-radius: 8px; overflow: hidden;">
          <div style="background: #003D6B; color: white; padding: 20px; text-align: center;">
            <h2 style="margin: 0;">ليد جديد - WaterWay Development</h2>
          </div>
          <div style="padding: 24px;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px; font-weight: bold; color: #555; width: 120px;">الاسم:</td>
                <td style="padding: 10px; color: #111;">${name}</td>
              </tr>
              <tr style="background: #f9f9f9;">
                <td style="padding: 10px; font-weight: bold; color: #555;">رقم الموبايل:</td>
                <td style="padding: 10px; color: #111;">${phone}</td>
              </tr>
              <tr>
                <td style="padding: 10px; font-weight: bold; color: #555;">المصدر:</td>
                <td style="padding: 10px; color: #111;">${formId}</td>
              </tr>
              <tr style="background: #f9f9f9;">
                <td style="padding: 10px; font-weight: bold; color: #555;">التاريخ:</td>
                <td style="padding: 10px; color: #111;">${new Date().toLocaleString("ar-EG")}</td>
              </tr>
            </table>
          </div>
          <div style="background: #EAF4FF; padding: 12px; text-align: center;">
            <a href="tel:+2${phone}" style="background: #005B9A; color: white; padding: 10px 24px; border-radius: 6px; text-decoration: none; font-weight: bold;">
              اتصل بالعميل
            </a>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Email error:", err);
    return NextResponse.json({ error: "Failed to send" }, { status: 500 });
  }
}
