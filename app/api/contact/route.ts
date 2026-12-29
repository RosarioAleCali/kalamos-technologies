import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { verifyRecaptchaToken } from '@/lib/verifyRecaptcha';
import {
  MAX_MESSAGE_LENGTH,
  MAX_NAME_LENGTH,
  readEmail,
  readJsonObject,
  readString,
} from '@/lib/validation';

export async function POST(req: NextRequest) {
  const body = await readJsonObject(req);
  if (!body) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  // Validate form data
  const name = readString(body.name, MAX_NAME_LENGTH);
  const email = readEmail(body.email);
  const message = readString(body.message, MAX_MESSAGE_LENGTH);

  if (!name || !email || !message || /[\r\n]/.test(name)) {
    return NextResponse.json(
      { error: 'A name, a valid email address and a message are required' },
      { status: 400 }
    );
  }

  const recaptcha = await verifyRecaptchaToken(body.recaptchaToken, 'contact_form_submit');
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

    // Send the email
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.CONTACT_EMAIL,
      replyTo: { name, address: email },
      subject: 'You got mail from Kalamos.tech',
      text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`,
    });

    // Respond with success
    return NextResponse.json({ message: 'Your message has been sent successfully!' }, { status: 200 });
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
  }
}
