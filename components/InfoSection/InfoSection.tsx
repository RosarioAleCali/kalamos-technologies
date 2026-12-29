import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Shared/Reveal";

type InfoImage = {
  src: string;
  alt: string;
};

type InfoSectionProps = {
  title: string;
  description: string;
  href: string;
  images: InfoImage[];
  reverse?: boolean;
};

export default function InfoSection({
  title,
  description,
  href,
  images,
  reverse = false,
}: InfoSectionProps) {
  return (
    <Reveal
      as="section"
      className="w-full py-16 px-6 sm:px-10 md:px-20"
      delay={0.2}
      amount={0.3}
    >
      <div
        className={`flex flex-col-reverse md:flex-row ${
          reverse ? "md:flex-row-reverse" : ""
        } gap-y-10 md:gap-x-10 items-center`}
      >
        {/* Text + Image Stack (Mobile) */}
        <div className="w-full md:w-1/2 text-white space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">{title}</h2>
          <p className="text-lg md:text-xl opacity-90">{description}</p>

          {/* Single Image on Mobile */}
          <div className="relative w-full h-[250px] md:hidden rounded-lg overflow-hidden shadow-xl">
            {images[0] && (
              <Image
                src={images[0].src}
                alt={images[0].alt}
                fill
                className="object-cover"
                sizes="100vw"
              />
            )}
          </div>

          <Link
            href={href}
            className="inline-block text-primary-brand hover:underline text-lg"
          >
            Learn more →
          </Link>
        </div>

        {/* Double Image Stack (Desktop only) */}
        <div className="hidden md:block relative w-full md:w-1/2 h-[400px]">
          {images.length >= 2 && (
            <>
              <div className="absolute top-0 left-0 w-4/5 h-4/5 rounded-lg overflow-hidden shadow-xl transform rotate-[-6deg] z-10">
                <Image
                  src={images[0].src}
                  alt={images[0].alt}
                  fill
                  className="object-cover"
                  sizes="40vw"
                />
              </div>
              <div className="absolute bottom-0 right-0 w-4/5 h-4/5 rounded-lg overflow-hidden shadow-xl transform rotate-[6deg] z-0">
                <Image
                  src={images[1].src}
                  alt={images[1].alt}
                  fill
                  className="object-cover"
                  sizes="40vw"
                />
              </div>
            </>
          )}
        </div>
      </div>
    </Reveal>
  );
}
