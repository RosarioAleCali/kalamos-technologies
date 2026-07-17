import { NextRequest, NextResponse } from 'next/server';
import { verifyRecaptchaToken } from '@/lib/verifyRecaptcha';

export async function POST(req: NextRequest) {
  const { email, recaptchaToken } = await req.json();

  if (!email) {
    return NextResponse.json({ error: 'Email is required' }, { status: 400 });
  }

  const recaptcha = await verifyRecaptchaToken(recaptchaToken, 'newsletter_submit');
  if (!recaptcha.success) {
    return NextResponse.json({ error: recaptcha.error }, { status: 403 });
  }

  try {
    const scriptResponse = await fetch(process.env.GSCRIPT_URL!, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ email }),
    });

    const text = await scriptResponse.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      console.error(
        `Newsletter endpoint returned non-JSON (HTTP ${scriptResponse.status}, final URL ${scriptResponse.url}): ${text.slice(0, 300)}`
      );
      return NextResponse.json({ error: 'Newsletter service is unavailable.' }, { status: 502 });
    }

    return NextResponse.json({ message: data.message }, { status: data.status });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Something went wrong.' }, { status: 500 });
  }
}
