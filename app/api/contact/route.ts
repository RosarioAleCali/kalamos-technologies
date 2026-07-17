import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { verifyRecaptchaToken } from '@/lib/verifyRecaptcha';

export async function POST(req: NextRequest) {
  const { name, email, message, recaptchaToken } = await req.json();

  // Validate form data
  if (!name || !email || !message) {
    return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
  }

  const recaptcha = await verifyRecaptchaToken(recaptchaToken, 'contact_form_submit');
  if (!recaptcha.success) {
    return NextResponse.json({ error: recaptcha.error }, { status: 403 });
  }

  try {
    // Configure the transporter
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
      },
    });

    // Prepare the email
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.CONTACT_EMAIL,
      subject: 'You got mail from Kalamos.tech',
      text: `
        Name: ${name}
        Email: ${email}
        Message: ${message}`,
    };

    // Send the email
    await transporter.sendMail(mailOptions);

    // Respond with success
    return NextResponse.json({ message: 'Your message has been sent successfully!' }, { status: 200 });
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
  }
}