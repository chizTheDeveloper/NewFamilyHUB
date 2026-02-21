'use client';

import React from 'react';

export default function MomsWithTeensMembersPage() {
  return (
    <>
      <style jsx>{`
        .google-form-container {
          position: relative;
          overflow: hidden;
          max-width: 800px;
          margin: 0 auto;
        }

        .google-form-container iframe {
          width: 100%;
          display: block;
        }

        @media (max-width: 768px) {
          .google-form-container {
            padding: 0 10px;
          }
        }
      `}</style>
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-familyhub-orange to-orange-600 text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Members
            </h1>
            <p className="text-xl max-w-3xl mx-auto">
              Become a member with access to immigration resources and professional aid.
            </p>
          </div>
        </section>

        {/* Form Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">

              {/* Introduction */}
              <div className="text-center mb-12">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
                  Become a Member
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  Join our community and gain access to comprehensive immigration resources,
                  professional aid, and ongoing support for your settlement journey.
                </p>
              </div>

              {/* Google Form Container */}
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <div className="google-form-container">
                  <iframe
                    src="https://docs.google.com/forms/d/e/1FAIpQLSdRfZTtkgWmvyvBnhOE3ThxVFd7VYwLp3es_JqYKJJyKbfpVQ/viewform?pli=1&pli=1&pli=1&pli=1"
                    width="100%"
                    height="2093"
                    frameBorder="0"
                    marginHeight={0}
                    marginWidth={0}
                    className="w-full"
                    title="Members Registration Form"
                  >
                    Loading…
                  </iframe>
                </div>
              </div>

              {/* Membership Benefits */}
              <div className="mt-12">
                <div className="bg-orange-50 border border-orange-200 rounded-lg p-8">
                  <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                    Membership Benefits
                  </h3>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-familyhub-orange rounded-full flex items-center justify-center mb-4 mx-auto">
                        <i className="fas fa-star text-white text-2xl"></i>
                      </div>
                      <h4 className="font-semibold text-gray-800 mb-2">Immigration Resources</h4>
                      <p className="text-gray-600 text-sm">
                        Access comprehensive immigration guides, forms, and step-by-step assistance.
                      </p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-familyhub-orange rounded-full flex items-center justify-center mb-4 mx-auto">
                        <i className="fas fa-briefcase text-white text-2xl"></i>
                      </div>
                      <h4 className="font-semibold text-gray-800 mb-2">Professional Aid</h4>
                      <p className="text-gray-600 text-sm">
                        Get professional support for legal, employment, and settlement matters.
                      </p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-familyhub-orange rounded-full flex items-center justify-center mb-4 mx-auto">
                        <i className="fas fa-users text-white text-2xl"></i>
                      </div>
                      <h4 className="font-semibold text-gray-800 mb-2">Community Network</h4>
                      <p className="text-gray-600 text-sm">
                        Connect with other immigrant families and build lasting relationships.
                      </p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-familyhub-orange rounded-full flex items-center justify-center mb-4 mx-auto">
                        <i className="fas fa-calendar-check text-white text-2xl"></i>
                      </div>
                      <h4 className="font-semibold text-gray-800 mb-2">Priority Services</h4>
                      <p className="text-gray-600 text-sm">
                        Get priority access to workshops, consultations, and support services.
                      </p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-familyhub-orange rounded-full flex items-center justify-center mb-4 mx-auto">
                        <i className="fas fa-graduation-cap text-white text-2xl"></i>
                      </div>
                      <h4 className="font-semibold text-gray-800 mb-2">Educational Support</h4>
                      <p className="text-gray-600 text-sm">
                        Access educational resources, language support, and skill development programs.
                      </p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-familyhub-orange rounded-full flex items-center justify-center mb-4 mx-auto">
                        <i className="fas fa-heart text-white text-2xl"></i>
                      </div>
                      <h4 className="font-semibold text-gray-800 mb-2">Ongoing Support</h4>
                      <p className="text-gray-600 text-sm">
                        Receive continuous support throughout your settlement and integration journey.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div className="mt-8 text-center">
                <p className="text-gray-600 mb-4">
                  Questions about membership?
                </p>
                <a
                  href="/contact_us"
                  className="inline-block bg-familyhub-orange hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                >
                  Contact Us
                </a>
              </div>

              {/* Back to Main Page */}
              <div className="mt-8 text-center">
                <a
                  href="/"
                  className="inline-block text-familyhub-orange hover:underline font-medium"
                >
                  ← Back to Home
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
