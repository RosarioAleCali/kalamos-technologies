import Image from 'next/image';
import { SCREENSHOT_HEIGHT, SCREENSHOT_WIDTH } from '@/lib/spoold';

type PhoneScreenshotProps = {
  src: string;
  alt: string;
  className?: string;
};

/** An app screenshot in a rounded frame that suggests a phone. */
export default function PhoneScreenshot({ src, alt, className = '' }: PhoneScreenshotProps) {
  return (
    <div
      className={`overflow-hidden rounded-3xl border-4 border-gray-700 bg-white shadow-xl ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        width={SCREENSHOT_WIDTH}
        height={SCREENSHOT_HEIGHT}
        className="block h-auto w-full"
      />
    </div>
  );
}
