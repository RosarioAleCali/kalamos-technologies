const MIN_SCORE = 0.5;

type VerificationResult = {
  success: boolean;
  score?: number;
  error?: string;
};

export async function verifyRecaptchaToken(
  token: unknown,
  expectedAction: string
): Promise<VerificationResult> {
  if (typeof token !== 'string' || !token) {
    return { success: false, error: 'Missing reCAPTCHA token' };
  }

  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret) {
    console.error('RECAPTCHA_SECRET_KEY is not set');
    return { success: false, error: 'reCAPTCHA is not configured' };
  }

  try {
    const googleRes = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret, response: token }),
    });

    const data = await googleRes.json();

    if (!data.success || data.action !== expectedAction || data.score < MIN_SCORE) {
      return { success: false, score: data.score, error: 'Bot detection failed' };
    }

    return { success: true, score: data.score };
  } catch (err) {
    console.error('reCAPTCHA verification error:', err);
    return { success: false, error: 'reCAPTCHA verification failed' };
  }
}
