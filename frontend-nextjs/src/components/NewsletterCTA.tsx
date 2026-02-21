'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function NewsletterCTA() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Here you would typically send the email to your newsletter service
      // For now, we'll just simulate a successful submission
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setIsSubmitted(true);
      setEmail('');
    } catch (error) {
      console.error('Newsletter subscription error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-8 text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-green-800 mb-2">Thank You!</h3>
        <p className="text-green-700">
          You've successfully subscribed to our newsletter. We'll keep you updated with our latest blog posts and community news.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-familyhub-orange rounded-lg p-8 text-white text-center">
      <div className="max-w-2xl mx-auto">
        <h3 className="text-2xl font-bold mb-4">Stay Connected</h3>
        <p className="text-lg mb-6 opacity-90">
          Subscribe to our newsletter to receive the latest blog posts, community updates, and valuable resources for immigrant families.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto mb-6">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            required
            className="flex-1 px-4 py-3 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
          />
          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-white text-familyhub-orange px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Subscribing...' : 'Subscribe'}
          </button>
        </form>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center text-sm opacity-80">
          <span>Or explore more:</span>
          <div className="flex gap-4">
            <Link href="/blogs_newsletter" className="hover:underline">
              View Newsletters
            </Link>
            <Link href="/contact_us" className="hover:underline">
              Contact Us
            </Link>
            <Link href="/get-involved" className="hover:underline">
              Get Involved
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
