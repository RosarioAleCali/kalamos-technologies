import { useCallback } from 'react';

type RecaptchaResult = {
  success: boolean;
  score: number;
  error?: string;
};

export function useRecaptchaV3(siteKey: string) {
  const verifyRecaptcha = useCallback(
    async (action: string): Promise<RecaptchaResult> => {
      if (typeof window === 'undefined' || !window.grecaptcha) {
        return { success: false, score: 0, error: 'reCAPTCHA not loaded' };
      }

      try {
        const token = await window.grecaptcha.execute(siteKey, { action });

        const res = await fetch('/api/verify-recaptcha', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ token }),
        });

        if (!res.ok) {
          return { success: false, score: 0, error: 'Failed to verify token' };
        }

        const data = await res.json();
        return {
          success: data.success,
          score: data.score,
        };
      } catch (err) {
        console.error('reCAPTCHA error', err);
        return { success: false, score: 0, error: 'Unexpected error' };
      }
    },
    [siteKey]
  );

  return { verifyRecaptcha };
}
