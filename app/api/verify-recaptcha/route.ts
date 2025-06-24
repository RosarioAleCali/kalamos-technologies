import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const body = await req.json();
  const token = body.token;
  const secret = process.env.RECAPTCHA_SECRET_KEY;

  const verifyURL = `https://www.google.com/recaptcha/api/siteverify?secret=${secret}&response=${token}`;

  const googleRes = await fetch(verifyURL, {
    method: 'POST',
  });

  const data = await googleRes.json();

  if (!data.success || data.score < 0.5) {
    return NextResponse.json({ success: false, score: data.score }, { status: 403 });
  }

  return NextResponse.json({ success: true, score: data.score });
}
