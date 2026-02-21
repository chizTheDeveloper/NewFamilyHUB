'use client';

import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from 'react';

// export const metadata: Metadata = {
//   title: "What to Know - The FamilyHUB Foundation",
//   description: "Essential information and resources for newcomers to Canada, including documentation and support materials.",
// };

interface PageData {
  title: string;
  content: string;
  attachments: Array<{ name: string, url: string, description?: string }>;
}

export default function WhatToKnow() {
  const [pageData, setPageData] = useState<PageData | null>(null);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/pages/what-to-know`)
      .then(res => res.json())
      .then(data => setPageData(data))
      .catch(err => console.error(err));
  }, []);

  const sections = [
    {
      title: "Healthcare System",
      description: "Understanding Canada's healthcare system and how to access medical services.",
      items: [
        "How to get a health card",
        "Finding a family doctor",
        "Walk-in clinics and emergency services",
        "Prescription drug coverage",
        "Mental health services"
      ]
    },
    {
      title: "Education System",
      description: "Navigating the Canadian education system for your children.",
      items: [
        "School registration process",
        "Understanding grade levels",
        "ESL programs and support",
        "Parent-teacher communication",
        "Post-secondary education options"
      ]
    },
    {
      title: "Employment",
      description: "Finding work and understanding workplace rights in Canada.",
      items: [
        "Credential recognition",
        "Job search strategies",
        "Resume and interview tips",
        "Workplace rights and safety",
        "Professional development opportunities"
      ]
    },
    {
      title: "Banking & Finance",
      description: "Setting up your financial life in Canada.",
      items: [
        "Opening a bank account",
        "Building credit history",
        "Understanding taxes",
        "Government benefits and programs",
        "Financial planning and budgeting"
      ]
    },
    {
      title: "Housing",
      description: "Finding and securing housing in Canada.",
      items: [
        "Rental market basics",
        "Tenant rights and responsibilities",
        "Home buying process",
        "Utility services setup",
        "Neighborhood selection"
      ]
    },
    {
      title: "Legal & Documentation",
      description: "Important legal information and documentation requirements.",
      items: [
        "Social Insurance Number (SIN)",
        "Driver's license and ID",
        "Immigration document updates",
        "Legal aid services",
        "Consumer protection rights"
      ]
    }
  ];

  // Use dynamic docs from the database
  const allDocs = pageData?.attachments?.map(file => ({
    title: file.name,
    description: file.description || "Resource Document",
    icon: "fas fa-file-alt",
    pdfPath: file.url,
    downloadName: file.name
  })) || [];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-familyhub-orange text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">{pageData?.title || "What to Know"}</h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            Essential information and resources for newcomers to Canada
          </p>
        </div>
      </section>

      {/* Dynamic Content Section (if present) */}
      {pageData?.content && (
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className="prose max-w-4xl mx-auto" dangerouslySetInnerHTML={{ __html: pageData.content }}></div>
          </div>
        </section>
      )}

      {/* Welcome to Canada Section (Book Feature) */}
      <section className="py-24 bg-gray-100 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-center">
            {/* Image Side (Simulated Book) */}
            <div className="w-full lg:w-1/2 relative z-0 lg:-mr-20 mb-10 lg:mb-0 flex justify-center lg:justify-end">
              <div className="relative w-80 h-[500px] shadow-2xl transform lg:rotate-[-5deg] hover:rotate-0 transition-transform duration-500">
                <Image
                  src="/assets/images/welcome-to-canada-cover.jpg"
                  alt="Welcome to Canada Book Cover"
                  fill
                  className="object-cover rounded-r-lg"
                />
                {/* Book Spine Effect */}
                <div className="absolute left-0 top-0 bottom-0 w-4 bg-gradient-to-r from-gray-900 to-transparent opacity-50 rounded-l-sm"></div>
              </div>
            </div>

            {/* Content Side (Card) */}
            <div className="w-full lg:w-1/2 relative z-10">
              <div className="bg-white p-10 lg:p-14 rounded-xl shadow-xl max-w-xl">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Welcome to Canada; what you should know
                </h2>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  This is a book that contains important information about how to prepare for your migration to Canada. It gets you ready for life in Canada and familiarizes you with the Canadian system.
                </p>
                <Link
                  href="/assets/documentation/Welcome to Canada; what you should know.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-familyhub-orange hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-lg transition-colors duration-300 shadow-md"
                >
                  Download Book
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Documentation Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Our Documentation</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Explore our diverse range of educational resources and support programs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allDocs.map((item, idx) => (
              <div key={idx} className="doc-card group">
                <div className="bg-white border border-gray-100 rounded-xl shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 h-full flex flex-col p-8 items-center text-center">

                  {/* Icon */}
                  <div className="mb-6">
                    <i className={`${item.icon} text-4xl text-familyhub-orange`}></i>
                  </div>

                  {/* Title */}
                  <h5 className="text-lg font-bold text-gray-800 mb-4 h-14 flex items-center justify-center w-full">
                    {item.title}
                  </h5>

                  {/* Description */}
                  <p className="text-gray-500 text-sm leading-relaxed mb-8 flex-grow">
                    {item.description}
                  </p>

                  {/* Buttons */}
                  <div className="flex gap-4 w-full justify-center">
                    <Link
                      href={item.pdfPath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-familyhub-orange hover:bg-orange-600 text-white font-bold py-2.5 px-6 rounded-full text-sm transition-colors duration-300 flex-1 max-w-[120px]"
                    >
                      View
                    </Link>
                    <Link
                      href={item.pdfPath}
                      download={item.downloadName}
                      className="bg-familyhub-orange hover:bg-orange-600 text-white font-bold py-2.5 px-6 rounded-full text-sm transition-colors duration-300 flex-1 max-w-[120px]"
                    >
                      Download
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Essential Information Sections (Accordion/Grid) */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Your Guide to Canadian Life</h2>
            <p className="text-lg text-gray-600">
              Starting a new life in Canada can feel overwhelming. We've compiled essential information about the key systems and services you'll need to know about.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {sections.map((section, index) => (
              <div key={index} className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">{section.title}</h3>
                <p className="text-gray-600 mb-6">{section.description}</p>

                <h4 className="text-lg font-semibold text-gray-800 mb-3">Key Topics:</h4>
                <ul className="space-y-2">
                  {section.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start">
                      <svg className="w-5 h-5 text-familyhub-orange mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-gray-600">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Resources Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Additional Resources</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              These organizations and websites provide detailed information and support for newcomers to Canada.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-gray-800 mb-3">Government of Canada</h3>
              <p className="text-gray-600 mb-4">Official government resources for newcomers</p>
              <a href="https://www.canada.ca/en/immigration-refugees-citizenship/services/new-immigrants.html" target="_blank" rel="noopener noreferrer" className="text-familyhub-orange hover:underline">
                Visit Website →
              </a>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-gray-800 mb-3">Settlement Services</h3>
              <p className="text-gray-600 mb-4">Local settlement agencies in your area</p>
              <a href="https://www.cic.gc.ca/english/newcomers/services/index.asp" target="_blank" rel="noopener noreferrer" className="text-familyhub-orange hover:underline">
                Find Services →
              </a>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-gray-800 mb-3">Language Learning</h3>
              <p className="text-gray-600 mb-4">Free English and French language programs</p>
              <a href="https://www.canada.ca/en/immigration-refugees-citizenship/services/new-immigrants/new-life-canada/improve-english-french.html" target="_blank" rel="noopener noreferrer" className="text-familyhub-orange hover:underline">
                Learn More →
              </a>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-gray-800 mb-3">Job Bank</h3>
              <p className="text-gray-600 mb-4">Canada's national employment website</p>
              <a href="https://www.jobbank.gc.ca/" target="_blank" rel="noopener noreferrer" className="text-familyhub-orange hover:underline">
                Search Jobs →
              </a>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-gray-800 mb-3">Healthcare</h3>
              <p className="text-gray-600 mb-4">Provincial health insurance information</p>
              <a href="https://www.canada.ca/en/health-canada/services/health-care-system/health-care-insurance.html" target="_blank" rel="noopener noreferrer" className="text-familyhub-orange hover:underline">
                Get Info →
              </a>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-gray-800 mb-3">Consumer Protection</h3>
              <p className="text-gray-600 mb-4">Know your rights as a consumer in Canada</p>
              <a href="https://www.canada.ca/en/services/finance/consumer-affairs.html" target="_blank" rel="noopener noreferrer" className="text-familyhub-orange hover:underline">
                Learn Rights →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-familyhub-orange text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Need More Help?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Our team is here to support you through your settlement journey. Don't hesitate to reach out with questions or for personalized guidance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact_us"
              className="bg-white text-familyhub-orange px-8 py-3 rounded-full hover:bg-gray-100 transition-colors font-semibold shadow-lg"
            >
              Contact Us
            </Link>
            <Link
              href="/get-involved"
              className="border-2 border-white text-white px-8 py-3 rounded-full hover:bg-white hover:text-familyhub-orange transition-colors font-semibold shadow-lg"
            >
              Get Support
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
