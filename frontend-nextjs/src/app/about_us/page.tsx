import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about The FamilyHUB Foundation's mission, vision, and team dedicated to supporting immigrant families in Canada.",
};

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Vision, Mission, and Values Section */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Row 1: Vision & Mission (Image Left, Text Right) */}
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-32 lg:mb-40">
            <div className="relative h-[400px] lg:h-[600px] w-full rounded-[2rem] overflow-hidden shadow-2xl transform hover:scale-[1.02] transition-transform duration-500">
              <Image
                src="/assets/images/Orangefamily_1.png"
                alt="Family Group"
                fill
                className="object-cover"
              />
            </div>
            <div className="text-center lg:text-left px-4 lg:pl-12">
              <div className="mb-16">
                <h4 className="text-2xl font-bold text-gray-400 mb-6 uppercase tracking-[0.2em]">Our Vision</h4>
                <div className="w-24 h-px bg-gray-300 mb-8 mx-auto lg:mx-0"></div>
                <p className="text-xl text-gray-600 italic leading-loose font-light">
                  To foster a strong and dynamic family structure in our communities by creating awareness and encouraging togetherness.
                </p>
              </div>

              <div>
                <h4 className="text-2xl font-bold text-gray-400 mb-6 uppercase tracking-[0.2em]">Our Mission</h4>
                <div className="w-24 h-px bg-gray-300 mb-8 mx-auto lg:mx-0"></div>
                <p className="text-xl text-gray-600 italic leading-loose font-light">
                  Creating a community where openminded individuals and groups can offer advice to new and old immigrants with the intention of helping them thrive during times of uncertainty.
                </p>
              </div>
            </div>
          </div>

          {/* Row 2: Values (Text Left, Image Right) */}
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 text-center lg:text-left px-4 lg:pr-12">
              <h4 className="text-2xl font-bold text-gray-400 mb-6 uppercase tracking-[0.2em]">Our Values</h4>
              <div className="w-24 h-px bg-gray-300 mb-8 mx-auto lg:mx-0"></div>
              <p className="text-xl text-gray-600 italic leading-loose font-light mb-8">
                We place a strong emphasis on honesty through candid feedback and advice. We nurture an atmosphere of openness, where members actively contribute with open minds, stress the importance of teamwork by fostering seamless collaboration and networking, prioritize the utmost respect for everyone's time and involvement, and exhibit empathy by genuinely understanding each other's needs and concerns.
              </p>
            </div>
            <div className="order-1 lg:order-2 relative h-[400px] lg:h-[600px] w-full rounded-[2rem] overflow-hidden shadow-2xl transform hover:scale-[1.02] transition-transform duration-500">
              <Image
                src="/assets/images/Orangefamily_2.png"
                alt="Family Values"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-8">What We Do</h2>
            <div className="flex justify-center mb-8">
              <span className="w-24 h-2 bg-primary inline-block"></span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h5 className="text-xl font-semibold mb-3">Community Support</h5>
              <p className="text-gray-600">
                Building connections among immigrant families and providing peer support networks.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h5 className="text-xl font-semibold mb-3">Educational Resources</h5>
              <p className="text-gray-600">
                Providing access to educational materials, tutoring, and skill development programs.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h5 className="text-xl font-semibold mb-3">Settlement Services</h5>
              <p className="text-gray-600">
                Helping families navigate Canadian systems, from healthcare to employment.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h5 className="text-xl font-semibold mb-3">Mental Health Support</h5>
              <p className="text-gray-600">
                Offering counseling services and emotional support for families in transition.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2V6" />
                </svg>
              </div>
              <h5 className="text-xl font-semibold mb-3">Career Development</h5>
              <p className="text-gray-600">
                Providing job search assistance, skills training, and professional networking opportunities.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <h5 className="text-xl font-semibold mb-3">Language Support</h5>
              <p className="text-gray-600">
                Offering English language learning programs and translation services.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-8">OUR TEAM</h2>
          </div>

          {/* Executive Director */}
          <div className="flex justify-center mb-16">
            <div className="text-center">
              <div className="relative w-48 h-48 mx-auto mb-6">
                <Image
                  src="/assets/our_team/Debrah.jpg"
                  alt="Deborah I."
                  fill
                  className="rounded-xl object-cover shadow-lg"
                />
              </div>
              <h4 className="text-2xl font-bold text-gray-800 mb-1">Deborah I.</h4>
              <p className="text-gray-500 font-bold text-sm tracking-wide uppercase">Founder and<br />Executive Director</p>
            </div>
          </div>

          {/* Board Members */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto mb-20">
            {/* Allison */}
            <div className="text-center">
              <div className="relative w-40 h-40 mx-auto mb-4">
                <Image
                  src="/assets/our_team/Allison.jpg"
                  alt="Allison L."
                  fill
                  className="rounded-xl object-cover shadow-md"
                />
              </div>
              <h5 className="text-xl font-bold text-gray-800 mb-1">Allison L.</h5>
              <p className="text-gray-500 font-bold text-xs tracking-wide uppercase">Legal</p>
            </div>

            {/* Roland */}
            <div className="text-center">
              <div className="relative w-40 h-40 mx-auto mb-4">
                <Image
                  src="/assets/our_team/Roland.jpeg"
                  alt="Roland I."
                  fill
                  className="rounded-xl object-cover shadow-md"
                />
              </div>
              <h5 className="text-xl font-bold text-gray-800 mb-1">Roland I.</h5>
              <p className="text-gray-500 font-bold text-xs tracking-wide uppercase">Treasurer</p>
            </div>

            {/* Mercy */}
            <div className="text-center">
              <div className="relative w-40 h-40 mx-auto mb-4">
                <Image
                  src="/assets/our_team/Mercy_Onuoha.jpg"
                  alt="Mercy O."
                  fill
                  className="rounded-xl object-cover shadow-md"
                />
              </div>
              <h5 className="text-xl font-bold text-gray-800 mb-1">Mercy O.</h5>
              <p className="text-gray-500 font-bold text-xs tracking-wide uppercase">Board Secretary</p>
            </div>

            {/* Michael */}
            <div className="text-center">
              <div className="relative w-40 h-40 mx-auto mb-4">
                <Image
                  src="/assets/our_team/Michael_Abu_.jpg"
                  alt="Michael A."
                  fill
                  className="rounded-xl object-cover shadow-md"
                />
              </div>
              <h5 className="text-xl font-bold text-gray-800 mb-1">Michael A.</h5>
              <p className="text-gray-500 font-bold text-xs tracking-wide uppercase">Advisory Board</p>
            </div>
          </div>

          {/* Extended Team - 2 Columns */}
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-y-12 gap-x-8 text-center">
              {/* Column 1 */}
              <div className="space-y-12">
                <div>
                  <h5 className="text-lg font-bold text-gray-800">Anthonia A.</h5>
                  <p className="text-gray-500 text-sm">Human Resource Director</p>
                </div>
                <div>
                  <h5 className="text-lg font-bold text-gray-800">Chima C.</h5>
                  <p className="text-gray-500 text-sm">Software Developer</p>
                </div>
                <div>
                  <h5 className="text-lg font-bold text-gray-800">Jayne J.</h5>
                  <p className="text-gray-500 text-sm">Volunteering Coordinator</p>
                </div>
              </div>

              {/* Column 2 */}
              <div className="space-y-12">
                <div>
                  <h5 className="text-lg font-bold text-gray-800">Leader Joshua and Violet N.</h5>
                  <p className="text-gray-500 text-sm">Mentors Coordinator</p>
                </div>
                <div>
                  <h5 className="text-lg font-bold text-gray-800">Paul O.</h5>
                  <p className="text-gray-500 text-sm">Community Engagement Committee</p>
                </div>
                <div>
                  <h5 className="text-lg font-bold text-gray-800">Prof. Oxford F.</h5>
                  <p className="text-gray-500 text-sm">Wellness Consultant</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 bg-familyhub-orange">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Join Us in Making a Difference
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Your support helps us continue providing essential services and building stronger communities for immigrant families across Canada.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/donate"
                className="bg-white text-familyhub-orange px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors duration-200 shadow-lg hover:shadow-xl"
              >
                Make a Donation
              </Link>
              <Link
                href="/get-involved"
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white hover:text-familyhub-orange transition-colors duration-200"
              >
                Get Involved
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
