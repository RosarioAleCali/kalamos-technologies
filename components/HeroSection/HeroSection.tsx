'use client';
import Image from "next/image";
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

const typingSpeed = 15;
const HeroSection = () => {
  const fullText = ["Kalamos Technologies", "Where your web experience begins"];
  const [currentLines, setCurrentLines] = useState(['', '']);
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    if (lineIndex < fullText.length) {
      if (charIndex < fullText[lineIndex].length) {
        const timeout = setTimeout(() => {
          setCurrentLines((prev) => {
            const newLines = [...prev];
            newLines[lineIndex] += fullText[lineIndex][charIndex];
            return newLines;
          });
          setCharIndex((prev) => prev + 1);
        }, typingSpeed);
        return () => clearTimeout(timeout);
      } else {
        setTimeout(() => {
          setLineIndex((prev) => prev + 1);
          setCharIndex(0);
        }, 800);
      }
    }
  });

  return (
    <section className="flex items-center justify-center min-h-[45vh] pt-24 md:pt-0">
      <div className="flex flex-col md:flex-row items-center md:items-center gap-8 w-full max-w-6xl px-4 justify-center text-center md:text-left">
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="w-48 h-48 rounded-full flex-shrink-0 content-center"
        >
          <Image
            src="/images/company-logo.svg"
            alt="Kalamos Technologies logo"
            width={180}
            height={93}
            style={{ height: 'auto' }}
            priority
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="flex-grow min-h-[5.5rem]"
        >
          <h1 className="text-2xl text-white sm:text-3xl md:text-4xl font-bold whitespace-nowrap">
            {currentLines[0] && <div>{currentLines[0]}</div>}
            {currentLines[1] && (
              <div className="text-lg sm:text-xl md:text-2xl font-normal mt-2 whitespace-nowrap">
                {currentLines[1]}
              </div>
            )}
          </h1>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
