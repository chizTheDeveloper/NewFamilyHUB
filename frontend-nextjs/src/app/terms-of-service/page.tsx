import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service - The FamilyHUB Foundation',
  description: 'Read our Terms of Service to understand the rules and guidelines for using The FamilyHUB Foundation website and services.',
  keywords: 'terms of service, terms of use, user agreement, website terms, service conditions',
};

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-familyhub-orange to-orange-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Terms of Service
          </h1>
          <p className="text-xl max-w-3xl mx-auto">
            Please read these terms carefully before using our website and services.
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
                  Welcome to The FamilyHUB Foundation ("we," "our," or "us"). These Terms of Service ("Terms") govern your 
                  use of our website, programs, and services. By accessing or using our services, you agree to be bound by 
                  these Terms and our Privacy Policy.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  The FamilyHUB Foundation is a registered Canadian non-profit organization dedicated to supporting immigrant 
                  families in their journey to finding stability and fulfillment in Canada.
                </p>
              </div>

              {/* Acceptance of Terms */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-familyhub-orange mb-4">Acceptance of Terms</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  By accessing our website, participating in our programs, or using our services, you acknowledge that you have 
                  read, understood, and agree to be bound by these Terms. If you do not agree to these Terms, please do not 
                  use our services.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  These Terms apply to all users, including visitors, program participants, volunteers, donors, and partners.
                </p>
              </div>

              {/* Use of Services */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-familyhub-orange mb-4">Use of Our Services</h2>
                
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Permitted Use</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  You may use our services for lawful purposes only. You agree to:
                </p>
                <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
                  <li>Provide accurate and complete information when registering or participating</li>
                  <li>Respect the rights and dignity of other participants</li>
                  <li>Follow program guidelines and instructions from staff</li>
                  <li>Maintain confidentiality when required</li>
                  <li>Use our website and services in accordance with applicable laws</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-800 mb-3">Prohibited Use</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  You agree not to:
                </p>
                <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
                  <li>Use our services for any unlawful or fraudulent purpose</li>
                  <li>Harass, intimidate, or discriminate against other users</li>
                  <li>Share inappropriate, offensive, or harmful content</li>
                  <li>Attempt to gain unauthorized access to our systems</li>
                  <li>Interfere with the operation of our website or services</li>
                  <li>Violate any applicable laws or regulations</li>
                </ul>
              </div>

              {/* Program Participation */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-familyhub-orange mb-4">Program Participation</h2>
                
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Eligibility</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Program eligibility requirements vary by program. Participants must meet specific criteria and may be required 
                  to provide documentation. We reserve the right to verify eligibility and refuse participation if requirements 
                  are not met.
                </p>

                <h3 className="text-xl font-semibold text-gray-800 mb-3">Code of Conduct</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  All participants must adhere to our Code of Conduct, which includes:
                </p>
                <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
                  <li>Treating all individuals with respect and dignity</li>
                  <li>Maintaining a safe and inclusive environment</li>
                  <li>Respecting confidentiality and privacy</li>
                  <li>Following health and safety protocols</li>
                  <li>Reporting any concerns to staff immediately</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-800 mb-3">Termination of Participation</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We reserve the right to terminate program participation for violations of these Terms, our Code of Conduct, 
                  or for any behavior that compromises the safety or well-being of participants or staff.
                </p>
              </div>

              {/* Volunteer Services */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-familyhub-orange mb-4">Volunteer Services</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Volunteers are essential to our mission. By volunteering with us, you agree to:
                </p>
                <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
                  <li>Complete required training and background checks</li>
                  <li>Maintain professional boundaries with program participants</li>
                  <li>Protect confidential information</li>
                  <li>Follow organizational policies and procedures</li>
                  <li>Report any incidents or concerns promptly</li>
                </ul>
                <p className="text-gray-700 leading-relaxed">
                  Volunteer positions are unpaid and do not create an employment relationship.
                </p>
              </div>

              {/* Donations */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-familyhub-orange mb-4">Donations and Financial Contributions</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We gratefully accept donations to support our mission. By making a donation, you agree that:
                </p>
                <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
                  <li>Donations are voluntary and non-refundable unless required by law</li>
                  <li>Tax receipts will be issued in accordance with Canada Revenue Agency guidelines</li>
                  <li>Funds will be used to support our charitable purposes</li>
                  <li>We may recognize donors publicly unless you request anonymity</li>
                  <li>We reserve the right to refuse donations that conflict with our mission</li>
                </ul>
              </div>

              {/* Intellectual Property */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-familyhub-orange mb-4">Intellectual Property</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  All content on our website, including text, graphics, logos, images, and software, is the property of 
                  The FamilyHUB Foundation or our licensors and is protected by Canadian and international copyright laws.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  You may not reproduce, distribute, modify, or create derivative works from our content without written permission.
                </p>
              </div>

              {/* Privacy and Confidentiality */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-familyhub-orange mb-4">Privacy and Confidentiality</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We are committed to protecting your privacy. Our collection, use, and disclosure of personal information 
                  is governed by our Privacy Policy and applicable privacy laws.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Participants and volunteers may have access to confidential information about other individuals. You agree 
                  to maintain strict confidentiality and not disclose such information to unauthorized parties.
                </p>
              </div>

              {/* Disclaimers */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-familyhub-orange mb-4">Disclaimers</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Our services are provided "as is" without warranties of any kind. While we strive to provide accurate 
                  information and quality services, we cannot guarantee:
                </p>
                <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
                  <li>Uninterrupted or error-free website operation</li>
                  <li>Accuracy or completeness of information</li>
                  <li>Specific outcomes from program participation</li>
                  <li>Compatibility with all devices or browsers</li>
                </ul>
              </div>

              {/* Limitation of Liability */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-familyhub-orange mb-4">Limitation of Liability</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  To the maximum extent permitted by law, The FamilyHUB Foundation shall not be liable for any indirect, 
                  incidental, special, or consequential damages arising from your use of our services.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Our total liability for any claim shall not exceed the amount you paid for the specific service giving 
                  rise to the claim.
                </p>
              </div>

              {/* Indemnification */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-familyhub-orange mb-4">Indemnification</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  You agree to indemnify and hold harmless The FamilyHUB Foundation, its directors, officers, employees, 
                  and volunteers from any claims, damages, or expenses arising from your violation of these Terms or 
                  applicable laws.
                </p>
              </div>

              {/* Governing Law */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-familyhub-orange mb-4">Governing Law</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  These Terms are governed by the laws of Canada and the province/territory where our organization is 
                  registered. Any disputes will be resolved in the courts of that jurisdiction.
                </p>
              </div>

              {/* Changes to Terms */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-familyhub-orange mb-4">Changes to These Terms</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We may update these Terms from time to time. We will notify users of material changes by posting the 
                  updated Terms on our website and updating the "Last Updated" date. Continued use of our services after 
                  changes constitutes acceptance of the new Terms.
                </p>
              </div>

              {/* Contact Information */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-familyhub-orange mb-4">Contact Us</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  If you have questions about these Terms of Service, please contact us:
                </p>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <p className="text-gray-700 mb-2"><strong>The FamilyHUB Foundation</strong></p>
                  <p className="text-gray-700 mb-2">Legal Department</p>
                  <p className="text-gray-700 mb-2">Email: legal@familyhubfoundation.org</p>
                  <p className="text-gray-700 mb-2">Phone: [Phone Number]</p>
                  <p className="text-gray-700">Address: [Mailing Address]</p>
                </div>
              </div>

              {/* Related Links */}
              <div className="border-t border-gray-200 pt-8">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Related Documents</h3>
                <div className="flex flex-wrap gap-4">
                  <Link 
                    href="/privacy-policy" 
                    className="text-familyhub-orange hover:underline font-medium"
                  >
                    Privacy Policy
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
