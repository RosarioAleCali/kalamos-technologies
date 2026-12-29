'use client';

import { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { motion } from 'motion/react';
import { toast } from 'react-toastify';
import { useRecaptchaV3 } from '@/hooks/useRecaptchaV3';

interface FormData {
  email: string;
}

const NewsletterSection = () => {
  const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY!;

  const { getRecaptchaToken } = useRecaptchaV3(SITE_KEY);
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>();
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const onSubmit: SubmitHandler<FormData> = async (data) => {
    setIsSubmitting(true);

    try {
      const recaptchaToken = await getRecaptchaToken('newsletter_submit');

      if (!recaptchaToken) {
        toast.error('Bot detection failed: reCAPTCHA not loaded');
        return;
      }

      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: data.email, recaptchaToken })
      });

      const resData = await res.json();
      if (res.status === 200) {
        toast.success(resData.message);
        reset();
      } else if (res.status === 409) {
        toast.warning(resData.message);
        reset();
      } else {
        toast.error(resData.error ?? resData.message ?? 'Ops, something went wrong!');
      }
    } catch (error) {
      console.error(error);
      toast.error('Ops, something went wrong!');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
      viewport={{ once: true, amount: 0.3 }}
      className="py-24 px-6 sm:px-10 md:px-20 text-center text-white"
    >
      <div className="max-w-3xl mx-auto space-y-6">
        <h2 className="text-3xl md:text-4xl font-bold leading-tight">
          🎬 Something Epic Is Coming
        </h2>
        <p className="text-lg md:text-xl text-stone-50">
          We&apos;re building a brand new platform for movie and TV lovers — a smarter way to discover, track, and talk about what you watch. Want early access?
        </p>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <input
            type="email"
            placeholder="Enter your email"
            {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+$/i, message: 'Invalid email address' } })}
            className="px-4 py-3 rounded-md w-full sm:w-auto text-white dark:bg-gray-700 border border-gray-400 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.email && <p className="text-red-600 text-sm">{errors.email.message}</p>}
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex gap-2 px-5 py-3 bg-primary-brand text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            {isSubmitting && (
              <svg
                className="animate-spin h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                ></path>
              </svg>
            )}
            {isSubmitting ? 'Submitting...' : 'Notify Me'}
          </button>
        </form>
        <p className="text-sm text-gray-400">
          No spam. Just one email when we launch.
        </p>
      </div>
    </motion.section>
  );
};

export default NewsletterSection;
