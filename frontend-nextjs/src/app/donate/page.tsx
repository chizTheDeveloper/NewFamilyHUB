import React from 'react';
import Image from 'next/image';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Donate - The FamilyHUB Foundation',
  description: 'Support immigrant families in Canada by making a donation to The FamilyHUB Foundation. Your contribution helps us provide essential resources and programs.',
  keywords: 'donate, donation, support, immigrant families, FamilyHUB Foundation, charity, Canada',
};

export default function DonatePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-familyhub-orange via-orange-500 to-orange-600 text-white py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
            Support Our Mission
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto leading-relaxed opacity-90">
            Your donation helps immigrant families build new lives in Canada through essential resources, programs, and community support
          </p>
        </div>
      </section>

      {/* Donation Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              
              {/* Logo Section */}
              <div className="text-center">
                <div className="bg-white rounded-2xl shadow-xl p-8 inline-block hover:shadow-2xl transition-shadow duration-300">
                  <Image
                    src="/assets/images/logo.png"
                    alt="FamilyHUB Foundation Logo"
                    width={290}
                    height={290}
                    className="rounded-xl hover:scale-105 transition-transform duration-300"
                    priority
                  />
                </div>
              </div>

              {/* Donation Information Card */}
              <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">
                  Make a Donation
                </h2>
                <div className="w-16 h-1 bg-gradient-to-r from-familyhub-orange to-orange-600 mb-6"></div>

                {/* Bank Details */}
                <div className="bg-gray-50 rounded-xl p-6 mb-6">
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-familyhub-orange rounded-full flex items-center justify-center mr-4">
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm2 6a2 2 0 114 0 2 2 0 01-4 0zm8 0a2 2 0 114 0 2 2 0 01-4 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div>
                        <div className="font-bold text-gray-800">THE FAMILYHUB FOUNDATION</div>
                      </div>
                    </div>

                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-familyhub-orange rounded-full flex items-center justify-center mr-4">
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zM4 8v6h12V8H4z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div>
                        <div className="text-gray-700">ROYAL BANK OF CANADA</div>
                      </div>
                    </div>

                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-familyhub-orange rounded-full flex items-center justify-center mr-4">
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zM14 6a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2h8zM6 8a2 2 0 012 2v2H6V8z" />
                        </svg>
                      </div>
                      <div>
                        <div className="font-mono text-gray-800 font-semibold">09277-003-100570-1</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Email Transfer Option */}
                <div className="border-t border-gray-200 pt-6">
                  <div className="flex items-center flex-wrap">
                    <div className="w-8 h-8 bg-familyhub-orange rounded-full flex items-center justify-center mr-4">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <span className="text-gray-700 mr-2">Email transfer to:</span>
                      <a 
                        href="mailto:donation@familyhubfoundation.ca"
                        className="text-familyhub-orange hover:text-orange-600 font-semibold transition-colors duration-200 underline"
                      >
                        donation@familyhubfoundation.ca
                      </a>
                    </div>
                  </div>
                </div>

                {/* Call to Action */}
                <div className="mt-8 p-6 bg-gradient-to-r from-familyhub-orange to-orange-600 rounded-xl text-white text-center">
                  <h3 className="text-xl font-bold mb-2">Every Donation Makes a Difference</h3>
                  <p className="opacity-90">
                    Your support helps us provide essential services, educational programs, and community resources to immigrant families across Canada.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8">
              Your Impact
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-6 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors duration-200">
                <div className="w-16 h-16 bg-familyhub-orange rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Essential Resources</h3>
                <p className="text-gray-600">
                  Providing settlement guides, language support, and navigation assistance for newcomer families.
                </p>
              </div>

              <div className="p-6 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors duration-200">
                <div className="w-16 h-16 bg-familyhub-orange rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Community Programs</h3>
                <p className="text-gray-600">
                  Supporting educational workshops, cultural events, and skill development programs.
                </p>
              </div>

              <div className="p-6 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors duration-200">
                <div className="w-16 h-16 bg-familyhub-orange rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Family Support</h3>
                <p className="text-gray-600">
                  Creating safe spaces for families to connect, learn, and thrive in their new communities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
