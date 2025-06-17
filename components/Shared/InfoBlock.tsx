"use client"

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function InfoBlock({ text }: { text: string }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <motion.div
      ref={ref}
      className="mb-10 text-lg text-stone-50 leading-relaxed"
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ delay: 0.3, duration: 0.6 }}
    >
      {text}
    </motion.div>
  );
}
