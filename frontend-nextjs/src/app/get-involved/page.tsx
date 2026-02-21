import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import "./get-involved.css";

export const metadata: Metadata = {
  title: "Get Involved",
  description: "Join The FamilyHUB Foundation in supporting immigrant families. Volunteer, donate, or partner with us to make a difference in your community.",
};

export default function GetInvolved() {

  const volunteerOpportunities = [
    {
      title: "Tutoring & Education",
      description: "Help children and youth with homework, language learning, and academic support.",
      commitment: "2-4 hours/week"
    },
    {
      title: "Community Outreach",
      description: "Connect with families in the community and help spread awareness about our programs.",
      commitment: "Flexible"
    },
    {
      title: "Event Support",
      description: "Assist with organizing and running community events and workshops.",
      commitment: "Event-based"
    },
    {
      title: "Translation Services",
      description: "Provide language support and translation services for families and documents.",
      commitment: "As needed"
    },
    {
      title: "Mentorship",
      description: "Guide and support families through their settlement journey in Canada.",
      commitment: "3-6 months"
    },
    {
      title: "Administrative Support",
      description: "Help with office tasks, data entry, and organizational activities.",
      commitment: "2-3 hours/week"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <h2 className="text-center text-familyhub-orange font-bold text">Our Programs</h2>

      <section className="community-services-section">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

            {/* Card 1: CyberSmart */}
            <div className="col-md-4">
              <div className="card h-100 text-center">
                <div className="square-img-container">
                  <Image
                    src="/assets/get_invloved/cyber_secure.png"
                    className="card-img-top"
                    alt="CyberSmart"
                    width={300}
                    height={300}
                  />
                </div>
                <div className="card-body">
                  <h5 className="card-title">CyberSmart Youth Ambassadors</h5>
                  <p className="card-text">
                    We welcome <span className="highlight-text">CyberSmart Youth Ambassadors</span> Empowering Teens to Lead Safer Digital Communities
                  </p>
                  <Link href="/cybersmart" className="custom-btn">CyberSmart</Link>
                </div>
              </div>
            </div>

            {/* Card 2: Expressive Ink */}
            <div className="col-md-4">
              <div className="card h-100 text-center">
                <div className="square-img-container">
                  <Image
                    src="/assets/get_invloved/exp_ink (1).jpg"
                    className="card-img-top"
                    alt="Expressive Ink"
                    width={300}
                    height={300}
                  />
                </div>
                <div className="card-body">
                  <h5 className="card-title">Expressive Ink</h5>
                  <p className="card-text">
                    <span className="highlight-text">Expressive Ink</span> is a creative writing club designed to support teenagers' emotional well-being through writing and self-expression.
                  </p>
                  <Link href="/expressive_ink" className="custom-btn">Expressive Ink</Link>
                </div>
              </div>
            </div>

            {/* Card 3: Tutoring */}
            <div className="col-md-4">
              <div className="card h-100 text-center">
                <div className="square-img-container">
                  <Image
                    src="/assets/get_invloved/tutor.png"
                    className="card-img-top"
                    alt="Tutoring"
                    width={300}
                    height={300}
                  />
                </div>
                <div className="card-body">
                  <h5 className="card-title">Tutoring</h5>
                  <p className="card-text">
                    Help us in <span className="highlight-text">Tutoring</span> expressive writing to the next generation and strengthen communication skills in the community.
                  </p>
                  <Link href="/tutoring" className="custom-btn">Apply</Link>
                </div>
              </div>
            </div>

            {/* Card 4 */}
            <div className="col-md-4">
              <div className="card h-100 text-center">
                <div className="square-img-container">
                  <Image
                    src="/assets/get_invloved/focusGroup.png"
                    className="card-img-top"
                    alt="Focus Group"
                    width={300}
                    height={300}
                  />
                </div>
                <div className="card-body">
                  <h5 className="card-title">Join one of our focus groups.</h5>
                  <p className="card-text">
                    Join our <span className="highlight-text">focus groups</span> supporting families. We provide safe spaces for mothers, fathers, and children.
                  </p>
                  <Link href="/focus-group" className="custom-btn">Join Focus Group</Link>
                </div>
              </div>
            </div>

            {/* Card 5 */}
            <div className="col-md-4">
              <div className="card h-100 text-center">
                <div className="square-img-container">
                  <Image
                    src="/assets/get_invloved/mom_teens.png"
                    className="card-img-top"
                    alt="Moms With Teens"
                    width={300}
                    height={300}
                  />
                </div>
                <div className="card-body">
                  <h5 className="card-title">Moms With Teens.</h5>
                  <p className="card-text">
                    Helping <span className="highlight-text">mothers</span> engage with their teenage children through storytelling, writing, and shared experiences.
                  </p>
                  <Link href="/moms_with_teens" className="custom-btn">Apply</Link>
                </div>
              </div>
            </div>

            {/* Card 6 */}
            <div className="col-md-4">
              <div className="card h-100 text-center">
                <div className="square-img-container">
                  <Image
                    src="/assets/get_invloved/members.jpg"
                    className="card-img-top"
                    alt="Members"
                    width={300}
                    height={300}
                  />
                </div>
                <div className="card-body">
                  <h5 className="card-title">Members</h5>
                  <p className="card-text">
                    Become a <span className="highlight-text">member</span> with access to immigration resources and professional aid.
                  </p>
                  <Link href="/members" className="custom-btn">Apply</Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Volunteer Opportunities */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Volunteer Opportunities</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Explore the various ways you can volunteer your time and skills to support immigrant families.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {volunteerOpportunities.map((opportunity, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg border-l-4 border-primary">
                <h3 className="text-lg font-bold text-gray-800 mb-2">{opportunity.title}</h3>
                <p className="text-gray-600 mb-3">{opportunity.description}</p>
                <div className="flex items-center text-primary text-sm font-semibold">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {opportunity.commitment}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/careers"
              className="bg-primary text-white px-8 py-3 rounded-full hover:bg-opacity-90 transition-colors"
            >
              View All Volunteer Positions
            </Link>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl  text-gray-800  font-bold mb-4">Your Impact Matters</h2>
            <p className="text-xl text-gray-600max-w-3xl mx-auto">
              See how your involvement can make a real difference in the lives of immigrant families.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl text-gray-600 font-bold mb-2">500+</div>
              <div className="text-lg text-gray-600">Families Supported</div>
            </div>
            <div className="text-center">
              <div className="text-4xl text-gray-600 font-bold mb-2">50+</div>
              <div className="text-lg text-gray-600">Active Volunteers</div>
            </div>
            <div className="text-center">
              <div className="text-4xl text-gray-600 font-bold mb-2">25+</div>
              <div className="text-lg text-gray-600">Programs & Services</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">What Our Volunteers Say</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Hear from our amazing volunteers about their experience making a difference.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold mr-4">
                  S
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">Sarah M.</h4>
                  <p className="text-gray-600 text-sm">Tutoring Volunteer</p>
                </div>
              </div>
              <p className="text-gray-600 italic">
                "Volunteering with FamilyHUB has been incredibly rewarding. Seeing the children I tutor gain confidence and improve their grades makes every hour worth it."
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold mr-4">
                  M
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">Michael R.</h4>
                  <p className="text-gray-600 text-sm">Community Outreach</p>
                </div>
              </div>
              <p className="text-gray-600 italic">
                "Being part of this organization has opened my eyes to the challenges immigrant families face. I'm proud to help them navigate their new life in Canada."
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold mr-4">
                  A
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">Aisha K.</h4>
                  <p className="text-gray-600 text-sm">Translation Services</p>
                </div>
              </div>
              <p className="text-gray-600 italic">
                "Using my language skills to help families understand important documents and communicate with services has been deeply fulfilling."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Ready to Make a Difference?</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Join our community of dedicated individuals working to support immigrant families in Canada. Your contribution, no matter how big or small, makes a real impact.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/careers"
              className="custom-btn"
            >
              Start Volunteering
            </Link>

          </div>
        </div>
      </section>
    </div>
  );
}
