'use client';

import { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { toast } from 'react-toastify';
import FormData from '@/types/FormData';
import { getRecaptchaToken, preloadRecaptcha } from '@/lib/recaptchaClient';

export default function ContactForm() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>();
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const onSubmit: SubmitHandler<FormData> = async (data) => {
    setIsSubmitting(true);

    try {
      const recaptchaToken = await getRecaptchaToken('contact_form_submit');

      if (!recaptchaToken) {
        toast.error('Bot detection failed: reCAPTCHA not loaded');
        return;
      }

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, recaptchaToken }),
      });

      if (response.ok) {
        toast.success('E-mail sent!');
        reset();
      } else if (response.status === 403) {
        toast.error('Bot detection failed');
      } else {
        toast.error('Ops, something went wrong!');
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
      className="flex flex-col gap-3 text-sm w-80"
    >
      <input
        type="text"
        placeholder="Name"
        aria-label="Name"
        autoComplete="name"
        {...register('name', { required: 'Name is required' })}
        className="px-3 py-2 bg-gray-800 border border-gray-700 rounded focus:outline-none focus:ring-2 focus:ring-primary-brand"
      />
      {errors.name && <p className="text-red-400 text-sm">{errors.name.message}</p>}
      <input
        type="email"
        placeholder="Email"
        aria-label="Email"
        autoComplete="email"
        {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+$/i, message: 'Invalid email address' } })}
        className="px-3 py-2 bg-gray-800 border border-gray-700 rounded focus:outline-none focus:ring-2 focus:ring-primary-brand"
      />
      {errors.email && <p className="text-red-400 text-sm">{errors.email.message}</p>}
      <textarea
        placeholder="Message"
        aria-label="Message"
        rows={3}
        {...register('message', { required: 'Message is required' })}
        className="px-3 py-2 bg-gray-800 border border-gray-700 rounded resize-none focus:outline-none focus:ring-2 focus:ring-primary-brand"
      />
      {errors.message && <p className="text-red-400 text-sm">{errors.message.message}</p>}
      <button
        type="submit"
        disabled={isSubmitting}
        className="self-end bg-primary-brand-strong text-white px-4 py-2 rounded hover:opacity-90 transition"
      >
        {isSubmitting ? 'Sending...' : 'Send'}
      </button>
    </form>
  );
}
