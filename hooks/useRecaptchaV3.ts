import { useCallback } from 'react';

export function useRecaptchaV3(siteKey: string) {
  const getRecaptchaToken = useCallback(
    async (action: string): Promise<string | null> => {
      if (typeof window === 'undefined' || !window.grecaptcha) {
        return null;
      }

      try {
        return await window.grecaptcha.execute(siteKey, { action });
      } catch (err) {
        console.error('reCAPTCHA error', err);
        return null;
      }
    },
    [siteKey]
  );

  return { getRecaptchaToken };
}
