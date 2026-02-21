'use client';

import React from 'react';

export default function MomsWithTeensSignupPage() {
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
            Join Moms with Teens
          </h1>
          <p className="text-xl max-w-3xl mx-auto">
            Register for our supportive community of mothers navigating the beautiful chaos of raising teenagers.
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
                Ready to Connect with Other Moms?
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Fill out the form below to join our monthly meetups where moms share experiences, 
                support each other, and remember that we're not alone in this journey.
              </p>
            </div>

            {/* Google Form Container */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="google-form-container">
                <iframe 
                  src="https://docs.google.com/forms/d/e/1FAIpQLScRGlJQbAgDHXgDpoGNGctXBIWZMMxfHoKz6AfvXCmcY4kiAA/viewform?embedded=true" 
                  width="100%" 
                  height="2093" 
                  frameBorder="0" 
                  marginHeight={0} 
                  marginWidth={0}
                  className="w-full"
                  title="Moms with Teens Registration Form"
                >
                  Loading…
                </iframe>
              </div>
            </div>

            {/* Additional Information */}
            <div className="mt-12 text-center">
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  What to Expect
                </h3>
                <div className="grid md:grid-cols-3 gap-6 text-left">
                  <div>
                    <div className="w-12 h-12 bg-familyhub-orange rounded-full flex items-center justify-center mb-3 mx-auto">
                      <i className="fas fa-calendar-alt text-white text-xl"></i>
                    </div>
                    <h4 className="font-semibold text-gray-800 mb-2 text-center">Monthly Meetups</h4>
                    <p className="text-gray-600 text-sm text-center">
                      Every second Saturday at 10 AM, either in-person at a local coffee shop or via Zoom.
                    </p>
                  </div>
                  <div>
                    <div className="w-12 h-12 bg-familyhub-orange rounded-full flex items-center justify-center mb-3 mx-auto">
                      <i className="fas fa-heart text-white text-xl"></i>
                    </div>
                    <h4 className="font-semibold text-gray-800 mb-2 text-center">Safe Space</h4>
                    <p className="text-gray-600 text-sm text-center">
                      A judgment-free environment where you can share, laugh, cry, and find support.
                    </p>
                  </div>
                  <div>
                    <div className="w-12 h-12 bg-familyhub-orange rounded-full flex items-center justify-center mb-3 mx-auto">
                      <i className="fas fa-users text-white text-xl"></i>
                    </div>
                    <h4 className="font-semibold text-gray-800 mb-2 text-center">Community</h4>
                    <p className="text-gray-600 text-sm text-center">
                      Connect with 5-10 other moms who understand the unique challenges of raising teens.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="mt-8 text-center">
              <p className="text-gray-600 mb-4">
                Have questions about the program? 
              </p>
              <a 
                href="/contact_us" 
                className="inline-block bg-familyhub-orange hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
    </>
  );
}
