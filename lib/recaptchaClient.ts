const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

let scriptPromise: Promise<void> | null = null;

/** Loads the reCAPTCHA v3 script once, the first time it is needed. */
function loadRecaptcha(): Promise<void> {
  if (scriptPromise) return scriptPromise;

  scriptPromise = new Promise<void>((resolve, reject) => {
    if (!SITE_KEY) {
      reject(new Error('NEXT_PUBLIC_RECAPTCHA_SITE_KEY is not set'));
      return;
    }

    const script = document.createElement('script');
    script.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(SITE_KEY)}`;
    script.async = true;
    script.onload = () => window.grecaptcha.ready(resolve);
    script.onerror = () => {
      script.remove();
      reject(new Error('Failed to load reCAPTCHA'));
    };
    document.head.appendChild(script);
  });

  // Let a later attempt retry after a failed load.
  scriptPromise.catch(() => {
    scriptPromise = null;
  });

  return scriptPromise;
}

/**
 * Starts loading reCAPTCHA in the background. Call it when a visitor first
 * interacts with a form, so the script is ready by the time they submit.
 */
export function preloadRecaptcha(): void {
  loadRecaptcha().catch(() => {});
}

export async function getRecaptchaToken(action: string): Promise<string | null> {
  try {
    await loadRecaptcha();
    return await window.grecaptcha.execute(SITE_KEY!, { action });
  } catch (err) {
    console.error('reCAPTCHA error', err);
    return null;
  }
}
