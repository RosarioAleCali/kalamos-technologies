'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';

const NewsletterSection = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = () => {
    alert(`Subscribed with: ${email}`);
    setEmail('');
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
      viewport={{ once: true, amount: 0.3 }}
      className="py-24 px-6 sm:px-10 md:px-20 text-center"
    >
      <div className="max-w-3xl mx-auto space-y-6">
        <h2 className="text-3xl md:text-4xl font-bold leading-tight">
          🎬 Something Epic Is Coming
        </h2>
        <p className="text-lg md:text-xl text-gray-300">
          We&apos;re building a brand new platform for movie and TV lovers — a smarter way to discover, track, and talk about what you watch. Want early access?
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="px-4 py-3 rounded-md w-full sm:w-auto text-black dark:text-white dark:bg-gray-700 border border-gray-400 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleSubscribe}
            className="px-5 py-3 bg-primary-brand text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Notify Me
          </button>
        </div>
        <p className="text-sm text-gray-400">
          No spam. Just one email when we launch.
        </p>
      </div>
    </motion.section>
  );
};

export default NewsletterSection;
