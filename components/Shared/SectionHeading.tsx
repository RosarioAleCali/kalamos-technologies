"use client"

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <motion.div
      ref={ref}
      className="mb-8 text-center"
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
    >
      <h1 className="text-3xl font-bold text-white">{title}</h1>
      {subtitle && <p className="text-lg text-stone-50 mt-2">{subtitle}</p>}
    </motion.div>
  );
}
