'use client';

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';

type RevealProps = {
  as?: 'div' | 'section';
  className?: string;
  /** Vertical distance travelled while fading in, in pixels. */
  y?: number;
  /** Seconds. */
  duration?: number;
  /** Seconds. */
  delay?: number;
  /**
   * Extra seconds to wait when the content is on screen as the page loads,
   * to order it after what is above it. Not applied when scrolled into view.
   */
  loadDelay?: number;
  /** Share of the element that must be in view before it is revealed. */
  amount?: number;
  children: ReactNode;
};

/**
 * Fades its content in once, when it enters the viewport.
 *
 * The server renders the content visible, and CSS animates whatever is on
 * screen at load (see .reveal in globals.css). After hydration, content that
 * is still off screen is hidden and then revealed when scrolled into view.
 */
export default function Reveal({
  as = 'div',
  className = '',
  y = 40,
  duration = 0.6,
  delay = 0,
  loadDelay = 0,
  amount = 0.1,
  children,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    let armed = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!armed) {
          if (entry.intersectionRatio > 0) {
            // Already on screen: the CSS load animation has covered it.
            observer.disconnect();
          } else {
            armed = true;
            el.dataset.reveal = 'pending';
          }
        } else if (entry.intersectionRatio >= amount) {
          el.dataset.reveal = 'shown';
          observer.disconnect();
        }
      },
      { threshold: [0, amount] }
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, [amount]);

  const Tag = as as 'div';
  const style = {
    '--reveal-y': `${y}px`,
    '--reveal-duration': `${duration}s`,
    '--reveal-delay': `${delay}s`,
    '--reveal-load-delay': `${loadDelay}s`,
  } as CSSProperties;

  return (
    <Tag ref={ref} className={`reveal ${className}`} style={style}>
      {children}
    </Tag>
  );
}
