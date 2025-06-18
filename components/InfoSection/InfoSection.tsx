'use client';
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { motion } from "framer-motion";

type InfoSectionProps = {
  title: string;
  description: string;
  href: string;
  imageUrls: string[];
  reverse?: boolean;
};

export default function InfoSection({
  title,
  description,
  href,
  imageUrls,
  reverse = false,
}: InfoSectionProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.3 }}
      className="w-full py-16 px-6 sm:px-10 md:px-20"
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
            {imageUrls[0] && (
              <Image
                src={imageUrls[0]}
                alt="info image"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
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
          {imageUrls.length >= 2 && (
            <>
              <div className="absolute top-0 left-0 w-4/5 h-4/5 rounded-lg overflow-hidden shadow-xl transform rotate-[-6deg] z-10">
                <Image
                  src={imageUrls[0]}
                  alt="image 1"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              <div className="absolute bottom-0 right-0 w-4/5 h-4/5 rounded-lg overflow-hidden shadow-xl transform rotate-[6deg] z-0">
                <Image
                  src={imageUrls[1]}
                  alt="image 2"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
            </>
          )}
        </div>
      </div>
    </motion.section>
  );
}
