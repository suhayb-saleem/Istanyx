import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
  try {
    const { name, email, message } = await request.json();

    // Basic server-side validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'All fields (name, email, message) are required.' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    const toEmail = process.env.CONTACT_EMAIL_TO || 'contact@istanyx.dev';
    const fromEmail = process.env.CONTACT_EMAIL_FROM || 'onboarding@resend.dev';
    const subject = `Istanyx Contact Form: ${name}`;
    
    const textContent = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
    const htmlContent = `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eaeaea; rounded: 8px;">
        <h2 style="color: #d6b36a; border-bottom: 1px solid #eaeaea; padding-bottom: 10px;">New Transmission Received</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
        <div style="margin-top: 20px; padding: 15px; background-color: #f9f9f9; border-radius: 4px; border-left: 4px solid #2baa7a;">
          <p style="margin: 0; white-space: pre-wrap;">${message}</p>
        </div>
      </div>
    `;

    // 1. Try Resend if configured
    if (process.env.RESEND_API_KEY) {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
        },
        body: JSON.stringify({
          from: `Istanyx Contact <${fromEmail}>`,
          to: toEmail,
          reply_to: email,
          subject: subject,
          text: textContent,
          html: htmlContent,
        }),
      });

      if (!res.ok) {
        const errText = await res.text();
        console.error('Resend API error:', errText);
        throw new Error(`Resend API error: ${res.status} ${errText}`);
      }

      return NextResponse.json({ success: true });
    }

    // 2. Try SMTP if configured
    if (process.env.SMTP_HOST) {
      const port = parseInt(process.env.SMTP_PORT || '587');
      const secure = process.env.SMTP_SECURE === 'true' || port === 465;

      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: port,
        secure: secure,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASSWORD,
        },
      });

      await transporter.sendMail({
        from: `"${name}" <${fromEmail}>`,
        to: toEmail,
        replyTo: email,
        subject: subject,
        text: textContent,
        html: htmlContent,
      });

      return NextResponse.json({ success: true });
    }

    // 3. Fallback: No email configuration found
    console.error('Error: Email service not configured. Please define RESEND_API_KEY or SMTP_* variables.');
    return NextResponse.json(
      { error: 'Email service is not configured on the server. Please define RESEND_API_KEY or SMTP_* environment variables.' },
      { status: 501 }
    );

  } catch (error: any) {
    console.error('Error in contact form API:', error);
    return NextResponse.json(
      { error: error?.message || 'Internal server error while sending email.' },
      { status: 500 }
    );
  }
}
