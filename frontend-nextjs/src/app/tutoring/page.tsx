'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
// import type { Metadata } from 'next'; // Metadata cannot be used in Client Components

// export const metadata: Metadata = {
//   title: 'Tutoring Service | The FamilyHUB Foundation',
//   description: 'Empowering students through personalized and group tutoring at an affordable rate. Academic support for grades 1-12 with expert educators.',
//   keywords: 'tutoring, education, academic support, homework help, test preparation, personalized learning, group sessions',
//   openGraph: {
//     title: 'Tutoring Service | The FamilyHUB Foundation',
//     description: 'Empowering students through personalized and group tutoring at an affordable rate.',
//     type: 'website',
//   },
// };

interface PageData {
  title: string;
  content: string;
  attachments: Array<{ name: string, url: string, description?: string }>;
}

export default function Tutoring() {
  const [pageData, setPageData] = useState<PageData | null>(null);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/pages/tutoring`)
      .then(res => res.json())
      .then(data => setPageData(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-familyhub-orange to-orange-600 text-white py-20">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto text-center">
            <Image
              src="/assets/images/logo.png"
              alt="FamilyHUB Foundation Logo"
              width={120}
              height={120}
              className="mx-auto mb-6 brightness-0 invert"
            />
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{pageData?.title || "TUTORING SERVICE"}</h1>
            <p className="text-xl mb-8 opacity-90">
              EMPOWERING STUDENTS THROUGH PERSONALIZED AND GROUP TUTORING AT AN AFFORDABLE RATE!
            </p>
            <Link
              href="#contact"
              className="inline-block bg-white text-familyhub-orange px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors"
            >
              Get Started Today
            </Link>
          </div>
        </div>
      </section>

      {/* Dynamic Content Section */}
      {pageData?.content ? (
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto prose lg:prose-xl" dangerouslySetInnerHTML={{ __html: pageData.content }}></div>
          </div>
        </section>
      ) : (
        <>
          {/* About Section - Default Content if no dynamic content */}
          <section className="py-20 bg-white">
            <div className="container mx-auto px-4">
              <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">About Our Tutoring Program</h2>
                  <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    Helping students reach their full potential through personalized guidance
                  </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  <div className="order-2 lg:order-1">
                    <div className="relative rounded-lg overflow-hidden shadow-lg">
                      <Image
                        src="/assets/images/ttr.jpeg"
                        alt="Students learning with tutor"
                        width={600}
                        height={400}
                        className="w-full h-auto object-cover"
                      />
                    </div>
                  </div>
                  <div className="order-1 lg:order-2">
                    <h3 className="text-2xl font-bold text-gray-800 mb-6">Building Confidence, Reinforcing Skills</h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      We're excited to launch our new tutoring initiative, created to equip students with tailored academic support.
                      This program builds confidence, reinforces essential skills, and helps learners thrive from grade 1 - 12.
                    </p>
                    <p className="text-gray-600 mb-8 leading-relaxed">
                      At FamilyHUB Foundation, we remain dedicated to providing every student with the tools, guidance,
                      and encouragement they need to reach their full potential.
                    </p>
                    <Link
                      href="#contact"
                      className="inline-block bg-familyhub-orange text-white px-6 py-3 rounded-full font-semibold hover:bg-orange-600 transition-colors"
                    >
                      Discover More
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {/* Dynamic Attachments Section */}
      {pageData?.attachments && pageData.attachments.length > 0 && (
        <section className="py-24 bg-white border-t">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">Tutoring Resources</h2>
              <p className="text-gray-500 max-w-2xl mx-auto">
                Access learning materials and program guides.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {pageData.attachments.map((file, idx) => (
                <div key={idx} className="bg-white border border-gray-100 rounded-xl shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 h-full flex flex-col p-8 items-center text-center group">
                  <div className="mb-6">
                    <i className="fas fa-file-alt text-4xl text-familyhub-orange"></i>
                  </div>
                  <h5 className="text-lg font-bold text-gray-800 mb-4 h-14 flex items-center justify-center w-full">
                    {file.name}
                  </h5>
                  <p className="text-gray-500 text-sm leading-relaxed mb-8 flex-grow">
                    {file.description || "Resource Document"}
                  </p>
                  <div className="flex gap-4 w-full justify-center">
                    <a
                      href={file.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-familyhub-orange hover:bg-orange-600 text-white font-bold py-2.5 px-6 rounded-full text-sm transition-colors duration-300 flex-1 max-w-[120px]"
                    >
                      View
                    </a>
                    <a
                      href={file.url}
                      download={file.name}
                      className="bg-familyhub-orange hover:bg-orange-600 text-white font-bold py-2.5 px-6 rounded-full text-sm transition-colors duration-300 flex-1 max-w-[120px]"
                    >
                      Download
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* What We Offer Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">What We Offer</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Comprehensive academic support tailored to each student's needs
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Feature Card 1 */}
              <div className="bg-white p-8 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-familyhub-orange rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className="fas fa-user-friends text-white text-2xl"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">Personalized & Group Sessions</h3>
                <p className="text-gray-600 leading-relaxed">
                  Choose between one-on-one tutoring for intensive support or group sessions for collaborative learning environment.
                </p>
              </div>

              {/* Feature Card 2 */}
              <div className="bg-white p-8 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-familyhub-orange rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className="fas fa-book-open text-white text-2xl"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">All Subjects & Grades</h3>
                <p className="text-gray-600 leading-relaxed">
                  Comprehensive support for all academic subjects from grade 1 through 12, tailored to curriculum requirements.
                </p>
              </div>

              {/* Feature Card 3 */}
              <div className="bg-white p-8 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-familyhub-orange rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className="fas fa-pencil-alt text-white text-2xl"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">Homework & Test Prep</h3>
                <p className="text-gray-600 leading-relaxed">
                  Expert guidance for completing assignments and preparing for tests, quizzes, and exams with confidence.
                </p>
              </div>

              {/* Feature Card 4 */}
              <div className="bg-white p-8 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow md:col-span-1 lg:col-span-1">
                <div className="w-16 h-16 bg-familyhub-orange rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className="fas fa-brain text-white text-2xl"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">Critical Thinking Skills</h3>
                <p className="text-gray-600 leading-relaxed">
                  Development of problem-solving abilities and critical thinking skills that extend beyond the classroom.
                </p>
              </div>

              {/* Feature Card 5 */}
              <div className="bg-white p-8 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow md:col-span-1 lg:col-span-2">
                <div className="w-16 h-16 bg-familyhub-orange rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className="fas fa-smile text-white text-2xl"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">Stress-Free Environment</h3>
                <p className="text-gray-600 leading-relaxed">
                  Creating a supportive, encouraging, and stress-free learning atmosphere where students can thrive.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other Programs Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Explore Our Other Programs</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Discover additional ways FamilyHUB Foundation supports immigrant families
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Expressive Ink */}
              <div className="bg-gray-50 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                <div className="text-center mb-4">
                  <div className="w-20 h-20 bg-familyhub-orange rounded-full flex items-center justify-center mx-auto">
                    <i className="fas fa-pen-fancy text-white text-2xl"></i>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3 text-center">Expressive Ink</h3>
                <p className="text-gray-600 text-sm mb-4 text-center">
                  A creative writing club designed to support the mental health and emotional well-being of teenagers.
                </p>
                <div className="text-center">
                  <Link
                    href="/expressive_ink"
                    className="inline-block bg-familyhub-orange text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-orange-600 transition-colors"
                  >
                    Learn More
                  </Link>
                </div>
              </div>

              {/* Moms with Teens */}
              <div className="bg-gray-50 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                <div className="text-center mb-4">
                  <div className="w-20 h-20 bg-familyhub-orange rounded-full flex items-center justify-center mx-auto">
                    <i className="fas fa-users text-white text-2xl"></i>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3 text-center">Moms with Teens</h3>
                <p className="text-gray-600 text-sm mb-4 text-center">
                  An initiative to support and empower moms with children from Grades 7 - 12.
                </p>
                <div className="text-center">
                  <Link
                    href="/moms_with_teens"
                    className="inline-block bg-familyhub-orange text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-orange-600 transition-colors"
                  >
                    Learn More
                  </Link>
                </div>
              </div>

              {/* What to Know */}
              <div className="bg-gray-50 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                <div className="text-center mb-4">
                  <div className="w-20 h-20 bg-familyhub-orange rounded-full flex items-center justify-center mx-auto">
                    <i className="fas fa-book text-white text-2xl"></i>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3 text-center">What to Know</h3>
                <p className="text-gray-600 text-sm mb-4 text-center">
                  Essential resources and information to help immigrant families navigate life in Canada.
                </p>
                <div className="text-center">
                  <Link
                    href="/what-to-know"
                    className="inline-block bg-familyhub-orange text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-orange-600 transition-colors"
                  >
                    Learn More
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Why Choose Us</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                What sets our tutoring service apart from the rest
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Why Choose Card 1 */}
              <div className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow border border-gray-100">
                <div className="w-16 h-16 bg-familyhub-orange rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className="fas fa-chalkboard-teacher text-white text-2xl"></i>
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-4">Expert Educators</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Our tutors are experienced, compassionate educators dedicated to student success.
                </p>
              </div>

              {/* Why Choose Card 2 */}
              <div className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow border border-gray-100">
                <div className="w-16 h-16 bg-familyhub-orange rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className="fas fa-clipboard-list text-white text-2xl"></i>
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-4">Personalized Plans</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Customized learning strategies designed for each student's unique needs.
                </p>
              </div>

              {/* Why Choose Card 3 */}
              <div className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow border border-gray-100">
                <div className="w-16 h-16 bg-familyhub-orange rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className="fas fa-calendar-alt text-white text-2xl"></i>
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-4">Flexible Scheduling</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Convenient session times that work with your child's busy routine.
                </p>
              </div>

              {/* Why Choose Card 4 */}
              <div className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow border border-gray-100">
                <div className="w-16 h-16 bg-familyhub-orange rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className="fas fa-dollar-sign text-white text-2xl"></i>
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-4">Affordable Rates</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Quality academic support at accessible prices for all families.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-familyhub-orange text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Help Your Child Succeed?</h2>
            <p className="text-xl mb-8 opacity-90">
              Enroll today and give your child the academic advantage they deserve!
            </p>
            <Link
              href="#contact"
              className="inline-block bg-white text-familyhub-orange px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Contact Us</h2>
              <p className="text-lg text-gray-600">
                Reach out to learn more about our tutoring services
              </p>
            </div>

            <div className="max-w-2xl mx-auto">
              {/* Contact Info Item 1 */}
              <div className="flex items-center p-6 bg-white rounded-lg shadow-md mb-6 hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-familyhub-orange rounded-full flex items-center justify-center mr-6">
                  <i className="fas fa-phone-alt text-white text-xl"></i>
                </div>
                <div>
                  <h5 className="text-lg font-semibold text-gray-800 mb-1">Phone</h5>
                  <p className="text-gray-600">+1 (613)-410-3229</p>
                </div>
              </div>

              {/* Contact Info Item 2 */}
              <div className="flex items-center p-6 bg-white rounded-lg shadow-md mb-6 hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-familyhub-orange rounded-full flex items-center justify-center mr-6">
                  <i className="fa fa-envelope text-white text-xl"></i>
                </div>
                <div>
                  <h5 className="text-lg font-semibold text-gray-800 mb-1">Email</h5>
                  <p className="text-gray-600">
                    <a
                      href="mailto:tutoring@familyhubfoundation.ca"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-familyhub-orange hover:underline"
                    >
                      Send Mail
                    </a>
                  </p>
                </div>
              </div>

              {/* Contact Info Item 3 */}
              <div className="flex items-center p-6 bg-white rounded-lg shadow-md mb-6 hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-familyhub-orange rounded-full flex items-center justify-center mr-6">
                  <i className="fab fa-instagram text-white text-xl"></i>
                </div>
                <div>
                  <h5 className="text-lg font-semibold text-gray-800 mb-1">Instagram</h5>
                  <p className="text-gray-600">
                    <a
                      href="https://instagram.com/familyhubfoundation"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-familyhub-orange hover:underline"
                    >
                      @familyhubfoundation
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
