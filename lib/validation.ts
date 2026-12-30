export const MAX_NAME_LENGTH = 100;
export const MAX_EMAIL_LENGTH = 254;
export const MAX_MESSAGE_LENGTH = 5000;

// One address and nothing else: no spaces, display names or address lists.
const EMAIL_PATTERN = /^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[^\s@<>(),;:"]+$/;

/** Returns the trimmed string, or null if it is missing, empty or too long. */
export function readString(value: unknown, maxLength: number): string | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > maxLength) return null;
  return trimmed;
}

/** Returns the trimmed email address, or null if it is not a valid one. */
export function readEmail(value: unknown): string | null {
  const email = readString(value, MAX_EMAIL_LENGTH);
  return email && EMAIL_PATTERN.test(email) ? email : null;
}

/** Parses a JSON request body into an object, or null if it is not one. */
export async function readJsonObject(req: Request): Promise<Record<string, unknown> | null> {
  try {
    const body: unknown = await req.json();
    return body && typeof body === 'object' && !Array.isArray(body)
      ? (body as Record<string, unknown>)
      : null;
  } catch {
    return null;
  }
}
