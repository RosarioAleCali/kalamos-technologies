'use client';

import { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { toast } from 'react-toastify';
import { getRecaptchaToken, preloadRecaptcha } from '@/lib/recaptchaClient';

interface FormData {
  email: string;
}

const NewsletterForm = () => {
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
    <form
      onSubmit={handleSubmit(onSubmit)}
      onFocus={preloadRecaptcha}
      className="flex flex-col sm:flex-row items-center justify-center gap-3">
      <input
        type="email"
        placeholder="Enter your email"
        aria-label="Email address"
        autoComplete="email"
        {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+$/i, message: 'Invalid email address' } })}
        className="px-4 py-3 rounded-md w-full sm:w-auto text-white dark:bg-gray-700 border border-gray-400 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      {errors.email && <p className="text-red-400 text-sm">{errors.email.message}</p>}
      <button
        type="submit"
        disabled={isSubmitting}
        className="flex gap-2 px-5 py-3 bg-primary-brand-strong text-white rounded-md hover:bg-blue-700 transition-colors"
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
  );
};

export default NewsletterForm;
