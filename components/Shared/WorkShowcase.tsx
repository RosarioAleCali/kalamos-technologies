"use client"

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useEffect, useState } from 'react';

interface WorkItem {
  title: string;
  description: string;
  link?: string;
  tags?: string[];
}

function AnimatedWorkCard({ item, index }: { item: WorkItem; index: number }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [hasBeenVisible, setHasBeenVisible] = useState(false);

  useEffect(() => {
    if (inView) setHasBeenVisible(true);
  }, [inView]);

  return (
    <motion.div
      ref={ref}
      className="p-6 border rounded-2xl shadow-sm bg-white dark:bg-gray-800"
      initial={{ opacity: 0, y: 10 }}
      animate={hasBeenVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.2 }}
    >
      <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{item.title}</h3>
      <p className="text-gray-600 dark:text-gray-400 mt-2">{item.description}</p>
      {item.tags && (
        <div className="flex flex-wrap gap-2 mt-3">
          {item.tags.map((tag, tagIdx) => (
            <span key={tagIdx} className="px-2 py-1 text-sm bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded">
              {tag}
            </span>
          ))}
        </div>
      )}
      {item.link && (
        <a href={item.link} target="_blank" rel="noopener noreferrer" className="inline-block mt-3 text-blue-600 dark:text-blue-400 hover:underline">
          View Project ↗
        </a>
      )}
    </motion.div>
  );
}

export default function WorkShowcase({ items }: { items: WorkItem[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {items.map((item, idx) => (
        <AnimatedWorkCard key={idx} item={item} index={idx} />
      ))}
    </div>
  );
}
