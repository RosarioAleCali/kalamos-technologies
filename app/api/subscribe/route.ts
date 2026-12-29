import { NextRequest, NextResponse } from 'next/server';
import { verifyRecaptchaToken } from '@/lib/verifyRecaptcha';
import { readEmail, readJsonObject } from '@/lib/validation';

const UPSTREAM_TIMEOUT_MS = 10_000;

export async function POST(req: NextRequest) {
  const body = await readJsonObject(req);
  const email = body && readEmail(body.email);

  if (!body || !email) {
    return NextResponse.json({ error: 'A valid email address is required' }, { status: 400 });
  }

  const recaptcha = await verifyRecaptchaToken(body.recaptchaToken, 'newsletter_submit');
  if (!recaptcha.success) {
    return NextResponse.json({ error: recaptcha.error }, { status: 403 });
  }

  const scriptUrl = process.env.GSCRIPT_URL;
  if (!scriptUrl) {
    console.error('GSCRIPT_URL is not set');
    return NextResponse.json({ error: 'Newsletter service is unavailable.' }, { status: 503 });
  }

  try {
    const scriptResponse = await fetch(scriptUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ email }),
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    });

    const text = await scriptResponse.text();
    let data: { message?: unknown; status?: unknown } | null;
    try {
      data = JSON.parse(text);
    } catch {
      data = null;
    }

    // The script reports its outcome as { message, status } in the body.
    const status = data?.status;
    const message = data?.message;
    if (
      typeof status !== 'number' ||
      !Number.isInteger(status) ||
      status < 200 ||
      status > 599 ||
      typeof message !== 'string'
    ) {
      console.error(
        `Newsletter endpoint returned an unexpected response (HTTP ${scriptResponse.status}, final URL ${scriptResponse.url}): ${text.slice(0, 300)}`
      );
      return NextResponse.json({ error: 'Newsletter service is unavailable.' }, { status: 502 });
    }

    // 409 means the address is already subscribed, which the form reports as a notice.
    const key = status < 300 || status === 409 ? 'message' : 'error';
    return NextResponse.json({ [key]: message }, { status });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Something went wrong.' }, { status: 500 });
  }
}
