import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy - The FamilyHUB Foundation',
  description: 'Learn how The FamilyHUB Foundation protects your privacy and handles your personal information in accordance with Canadian privacy laws.',
  keywords: 'privacy policy, data protection, personal information, PIPEDA, Canadian privacy laws',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-familyhub-orange to-orange-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Privacy Policy
          </h1>
          <p className="text-xl max-w-3xl mx-auto">
            Your privacy is important to us. Learn how we collect, use, and protect your personal information.
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
              
              {/* Last Updated */}
              <div className="mb-8 p-4 bg-orange-50 border border-orange-200 rounded-lg">
                <p className="text-sm text-gray-600">
                  <strong>Last Updated:</strong> January 1, 2025
                </p>
                <p className="text-sm text-gray-600 mt-2">
                  <strong>Effective Date:</strong> January 1, 2025
                </p>
              </div>

              {/* Introduction */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-familyhub-orange mb-4">Introduction</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  The FamilyHUB Foundation ("we," "our," or "us") is committed to protecting your privacy and personal information. 
                  This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our 
                  website, use our services, or participate in our programs.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  We comply with the Personal Information Protection and Electronic Documents Act (PIPEDA), provincial privacy 
                  legislation, and other applicable Canadian privacy laws. This policy is designed to help you understand your 
                  privacy rights and how we handle your personal information.
                </p>
              </div>

              {/* Information We Collect */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-familyhub-orange mb-4">Information We Collect</h2>
                
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Personal Information</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We may collect the following types of personal information:
                </p>
                <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
                  <li>Contact information (name, email address, phone number, mailing address)</li>
                  <li>Demographic information (age, gender, family composition)</li>
                  <li>Program participation information</li>
                  <li>Volunteer application details</li>
                  <li>Donation and payment information</li>
                  <li>Communication preferences</li>
                  <li>Emergency contact information</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-800 mb-3">Non-Personal Information</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We also collect non-personal information such as:
                </p>
                <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
                  <li>Website usage data and analytics</li>
                  <li>Browser type and version</li>
                  <li>Device information</li>
                  <li>IP address (anonymized)</li>
                  <li>Cookies and similar technologies</li>
                </ul>
              </div>

              {/* How We Use Information */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-familyhub-orange mb-4">How We Use Your Information</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We use your personal information for the following purposes:
                </p>
                <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
                  <li>To provide and improve our programs and services</li>
                  <li>To communicate with you about our programs, events, and initiatives</li>
                  <li>To process volunteer applications and manage volunteer activities</li>
                  <li>To process donations and issue tax receipts</li>
                  <li>To ensure the safety and security of participants</li>
                  <li>To comply with legal and regulatory requirements</li>
                  <li>To conduct research and evaluation to improve our services</li>
                  <li>To send newsletters and updates (with your consent)</li>
                </ul>
              </div>

              {/* Information Sharing */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-familyhub-orange mb-4">Information Sharing and Disclosure</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We do not sell, trade, or rent your personal information to third parties. We may share your information only in the following circumstances:
                </p>
                <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
                  <li><strong>Service Providers:</strong> With trusted third-party service providers who assist us in operating our website and programs</li>
                  <li><strong>Legal Requirements:</strong> When required by law, court order, or government regulation</li>
                  <li><strong>Safety:</strong> To protect the safety and security of our participants, staff, or the public</li>
                  <li><strong>Consent:</strong> With your explicit consent for specific purposes</li>
                  <li><strong>Partners:</strong> With program partners when necessary for service delivery (with your consent)</li>
                </ul>
              </div>

              {/* Data Security */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-familyhub-orange mb-4">Data Security</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We implement appropriate technical and organizational measures to protect your personal information against 
                  unauthorized access, alteration, disclosure, or destruction. These measures include:
                </p>
                <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
                  <li>Secure data transmission using SSL encryption</li>
                  <li>Regular security assessments and updates</li>
                  <li>Access controls and staff training</li>
                  <li>Secure data storage and backup procedures</li>
                  <li>Regular monitoring for security breaches</li>
                </ul>
              </div>

              {/* Your Rights */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-familyhub-orange mb-4">Your Privacy Rights</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Under Canadian privacy law, you have the right to:
                </p>
                <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
                  <li>Access your personal information we hold</li>
                  <li>Request correction of inaccurate information</li>
                  <li>Withdraw consent for certain uses of your information</li>
                  <li>Request deletion of your personal information (subject to legal requirements)</li>
                  <li>File a complaint with the Privacy Commissioner of Canada</li>
                  <li>Opt-out of marketing communications</li>
                </ul>
                <p className="text-gray-700 leading-relaxed">
                  To exercise these rights, please contact us using the information provided below.
                </p>
              </div>

              {/* Cookies */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-familyhub-orange mb-4">Cookies and Tracking Technologies</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We use cookies and similar technologies to enhance your experience on our website. Cookies help us:
                </p>
                <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
                  <li>Remember your preferences and settings</li>
                  <li>Analyze website traffic and usage patterns</li>
                  <li>Improve website functionality and user experience</li>
                  <li>Provide relevant content and advertisements</li>
                </ul>
                <p className="text-gray-700 leading-relaxed">
                  You can control cookies through your browser settings. However, disabling cookies may affect website functionality.
                </p>
              </div>

              {/* Data Retention */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-familyhub-orange mb-4">Data Retention</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We retain your personal information only as long as necessary to fulfill the purposes for which it was collected, 
                  or as required by law. Our retention periods vary depending on the type of information:
                </p>
                <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
                  <li>Program participation records: 7 years after program completion</li>
                  <li>Donation records: 7 years for tax and audit purposes</li>
                  <li>Volunteer records: 7 years after volunteer relationship ends</li>
                  <li>Website analytics: 26 months</li>
                  <li>Marketing communications: Until you unsubscribe</li>
                </ul>
              </div>

              {/* Children's Privacy */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-familyhub-orange mb-4">Children's Privacy</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We are committed to protecting the privacy of children. When we collect personal information from children 
                  under 18, we obtain parental or guardian consent. We collect only the minimum information necessary to 
                  provide our services and ensure child safety.
                </p>
              </div>

              {/* Changes to Policy */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-familyhub-orange mb-4">Changes to This Privacy Policy</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We may update this Privacy Policy from time to time to reflect changes in our practices or applicable laws. 
                  We will notify you of any material changes by posting the updated policy on our website and updating the 
                  "Last Updated" date. We encourage you to review this policy periodically.
                </p>
              </div>

              {/* Contact Information */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-familyhub-orange mb-4">Contact Us</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  If you have any questions about this Privacy Policy or our privacy practices, please contact us:
                </p>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <p className="text-gray-700 mb-2"><strong>The FamilyHUB Foundation</strong></p>
                  <p className="text-gray-700 mb-2">Privacy Officer</p>
                  <p className="text-gray-700 mb-2">Email: privacy@familyhubfoundation.org</p>
                  <p className="text-gray-700 mb-2">Phone: [Phone Number]</p>
                  <p className="text-gray-700 mb-4">Address: [Mailing Address]</p>
                  <p className="text-gray-700 text-sm">
                    You may also file a complaint with the Privacy Commissioner of Canada at 
                    <a href="https://www.priv.gc.ca" className="text-familyhub-orange hover:underline ml-1">www.priv.gc.ca</a>
                  </p>
                </div>
              </div>

              {/* Related Links */}
              <div className="border-t border-gray-200 pt-8">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Related Documents</h3>
                <div className="flex flex-wrap gap-4">
                  <Link 
                    href="/terms-of-service" 
                    className="text-familyhub-orange hover:underline font-medium"
                  >
                    Terms of Service
                  </Link>
                  <Link 
                    href="/contact_us" 
                    className="text-familyhub-orange hover:underline font-medium"
                  >
                    Contact Us
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
