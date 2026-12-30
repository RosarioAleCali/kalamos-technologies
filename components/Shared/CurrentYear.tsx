'use client';

/**
 * The current year. A client component so that it follows the visitor's
 * clock instead of staying at the year of the last build.
 */
export default function CurrentYear() {
  return <span suppressHydrationWarning>{new Date().getFullYear()}</span>;
}
