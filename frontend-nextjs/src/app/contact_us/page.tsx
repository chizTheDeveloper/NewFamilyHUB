'use client';

import { Suspense } from 'react';
import ContactForm from '@/components/ContactForm';

export default function ContactUs() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-familyhub-orange mx-auto mb-4"></div>
          <p className="text-gray-600">Loading contact form...</p>
        </div>
      </div>
    }>
      <ContactForm />
    </Suspense>
  );
}
