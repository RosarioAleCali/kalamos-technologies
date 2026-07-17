'use client'

import { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import Link from 'next/link';
import { toast } from 'react-toastify';
import FormData from '@/types/FormData';
import { useRecaptchaV3 } from '@/hooks/useRecaptchaV3';

export default function Footer() {
  const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY!;

  const { getRecaptchaToken } = useRecaptchaV3(SITE_KEY);
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>();
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const links = ['consulting', 'websites', 'about'];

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
    <footer className="w-full bg-gray-900 text-gray-200 py-10">
      <div className="flex flex-col items-center gap-8 max-w-6xl mx-auto px-4 text-center md:text-left">
        <div className="flex flex-col md:flex-row gap-6 justify-between w-full">
          {/* Column 1 */}
          <div className="flex-1 space-y-4 md:mr-16">
            <h1 className="text-2xl font-semibold">Kalamos Technologies</h1>
            <p className="text-sm text-gray-400">
              Kalamos Technologies isn’t just a consulting firm — we design, build,
              and launch digital products of our own. Our mission is to empower others
              while innovating ourselves.
            </p>
          </div>

          {/* Columns 2 and 3 grouped */}
          <div className="flex flex-col md:flex-row gap-6 flex-[2] items-center md:items-start text-center md:text-left">
            {/* Column 2 - Smaller width */}
            <div className="w-50 space-y-2">
              <h2 className="text-lg font-medium mb-2">Explore</h2>
              <nav className="flex flex-col gap-2 text-sm">
                {links.map((link) => (
                  <Link
                    key={link}
                    href={`/${link}`}
                    className="capitalize hover:underline hover:text-primary-brand transition-all"
                  >
                    {link}
                  </Link>
                ))}
              </nav>
            </div>

            {/* Column 3 - Contact Form */}
            <div className="space-y-4">
              <h2 className="text-lg font-medium mb-2">Get in Touch</h2>
              <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3 text-sm w-80">
                <input
                  type="text"
                  placeholder="Name"
                  {...register('name', { required: 'Name is required' })}
                  className="px-3 py-2 bg-gray-800 border border-gray-700 rounded focus:outline-none focus:ring-2 focus:ring-primary-brand"
                />
                {errors.name && <p className="text-red-600 text-sm">{errors.name.message}</p>}
                <input
                  type="email"
                  placeholder="Email"
                  {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+$/i, message: 'Invalid email address' } })}
                  className="px-3 py-2 bg-gray-800 border border-gray-700 rounded focus:outline-none focus:ring-2 focus:ring-primary-brand"
                />
                {errors.email && <p className="text-red-600 text-sm">{errors.email.message}</p>}
                <textarea
                  placeholder="Message"
                  rows={3}
                  {...register('message', { required: 'Message is required' })}
                  className="px-3 py-2 bg-gray-800 border border-gray-700 rounded resize-none focus:outline-none focus:ring-2 focus:ring-primary-brand"
                />
                {errors.message && <p className="text-red-600 text-sm">{errors.message.message}</p>}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="self-end bg-primary-brand text-white px-4 py-2 rounded hover:opacity-90 transition"
                >
                  {isSubmitting ? 'Sending...' : 'Send'}
                </button>
              </form>
            </div>
          </div>
        </div>

        <hr className="border-t border-gray-700 w-full mt-8" />

        <div className="flex flex-col md:flex-row justify-between items-center w-full text-xs text-gray-500 mt-4 gap-2">
          <p>&copy; {new Date().getFullYear()} Kalamos Technologies Inc. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy-policy" className="hover:underline hover:text-primary-brand transition">Privacy Policy</Link>
            <Link href="/terms-and-conditions" className="hover:underline hover:text-primary-brand transition">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
