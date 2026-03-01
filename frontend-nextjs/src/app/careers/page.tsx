'use client';


interface Position {
  id: number;
  title: string;
  term: string;
  description: string;
  duties: string[];
  icon: string;
  applyLink: string;
}


import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Careers() {
  const [showVolunteerPositions, setShowVolunteerPositions] = useState(true);
  const [showCommitteePositions, setShowCommitteePositions] = useState(true);
  const [selectedPosition, setSelectedPosition] = useState<any>(null);

  const [volunteerPositions, setVolunteerPositions] = useState<Position[]>([]);
  const [committeePositions, setCommitteePositions] = useState<Position[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/pages/careers`);
        if (res.ok) {
          const data = await res.json();
          if (data && typeof data.structured_data === 'object' && data.structured_data !== null) {
            setVolunteerPositions(data.structured_data.volunteer_positions || []);
            setCommitteePositions(data.structured_data.committee_positions || []);
          } else {
            // Fallback if data is missing or wrong type
            setVolunteerPositions([]);
            setCommitteePositions([]);
          }
        }
      } catch (error) {
        console.error("Error fetching careers data", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handlePositionClick = (position: any) => {
    setSelectedPosition(position);
  };

  const closeModal = () => {
    setSelectedPosition(null);
  };

  const toggleVolunteerSection = () => {
    setShowVolunteerPositions(!showVolunteerPositions);
  };

  const toggleCommitteeSection = () => {
    setShowCommitteePositions(!showCommitteePositions);
  };

  if (loading) return <div className="min-h-screen bg-gray-50 flex items-center justify-center">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-familyhub-orange to-orange-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Careers & Volunteering</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Join our mission to support immigrant families in Canada. Whether you're looking to volunteer your time or join our team, we have opportunities for you to make a meaningful impact.
          </p>
        </div>
      </section>

      {/* Volunteer Opportunities Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Volunteer Opportunities</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">
              Make a difference in the lives of immigrant families by volunteering with us. We offer flexible opportunities that fit your schedule and interests.
            </p>

            <button
              onClick={toggleVolunteerSection}
              className="inline-flex items-center bg-familyhub-orange text-white px-6 py-3 rounded-lg hover:bg-opacity-90 transition-colors"
            >
              <span className="mr-2">{showVolunteerPositions ? 'Hide' : 'Show'} Volunteer Positions</span>
              <svg
                className={`w-5 h-5 transform transition-transform ${showVolunteerPositions ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>

          {showVolunteerPositions && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {volunteerPositions.map((position) => (
                <div
                  key={position.id}
                  onClick={() => handlePositionClick(position)}
                  className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer hover:-translate-y-1"
                >
                  <div className="text-center mb-4">
                    <div className="w-16 h-16 bg-familyhub-orange rounded-full flex items-center justify-center mx-auto mb-3">
                      <i className={`${position.icon} text-white text-2xl`}></i>
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{position.title}</h3>
                    <p className="text-familyhub-orange font-semibold mb-3">Term: {position.term.replace('2025–2026 (August 2025 to August 2026)', '2025–2026')}</p>
                  </div>
                  <p className="text-gray-600 mb-4 text-sm line-clamp-3">{position.description.substring(0, 120)}...</p>
                  <button className="text-familyhub-orange font-semibold hover:underline">
                    Learn More →
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Committee Positions Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Committee Positions</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">
              Join our leadership team and help shape the future of our organization. Committee positions offer the opportunity to make strategic decisions and drive our mission forward.
            </p>

            <button
              onClick={toggleCommitteeSection}
              className="inline-flex items-center bg-familyhub-orange text-white px-6 py-3 rounded-lg hover:bg-opacity-90 transition-colors"
            >
              <span className="mr-2">{showCommitteePositions ? 'Hide' : 'Show'} Committee Positions</span>
              <svg
                className={`w-5 h-5 transform transition-transform ${showCommitteePositions ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>

          {showCommitteePositions && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {committeePositions.map((position) => (
                <div
                  key={position.id}
                  onClick={() => handlePositionClick(position)}
                  className="bg-gray-50 p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer hover:-translate-y-1"
                >
                  <div className="text-center mb-4">
                    <div className="w-16 h-16 bg-familyhub-orange rounded-full flex items-center justify-center mx-auto mb-3">
                      <i className={`${position.icon} text-white text-2xl`}></i>
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{position.title}</h3>
                    <p className="text-familyhub-orange font-semibold mb-3">Term: {position.term.replace('2025–2026 (August 2025 to August 2026)', '2025–2026')}</p>
                  </div>
                  <p className="text-gray-600 mb-4 text-sm line-clamp-3">{position.description.substring(0, 120)}...</p>
                  <button className="text-familyhub-orange font-semibold hover:underline">
                    Learn More →
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-familyhub-orange to-orange-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Get Involved?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Whether you have a few hours a week or want to take on a leadership role, we have opportunities that match your availability and interests.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact_us"
              className="bg-white text-familyhub-orange px-8 py-3 rounded-full hover:bg-gray-100 transition-colors font-semibold"
            >
              Contact Us
            </Link>
            <Link
              href="/donate"
              className="border-2 border-white text-white px-8 py-3 rounded-full hover:bg-white hover:text-familyhub-orange transition-colors font-semibold"
            >
              Support Our Mission
            </Link>
          </div>
        </div>
      </section>

      {/* Position Details Modal */}
      {selectedPosition && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-bold text-gray-800">{selectedPosition.title}</h3>
                <button
                  onClick={closeModal}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <p className="text-familyhub-orange font-semibold mb-4">Term: {selectedPosition.term}</p>
              <p className="text-gray-600 mb-6">{selectedPosition.description}</p>

              <h4 className="text-lg font-semibold mb-3">Key Responsibilities:</h4>
              <ul className="list-disc list-inside text-gray-600 mb-6 space-y-1">
                {selectedPosition.duties.map((duty: string, index: number) => (
                  <li key={index}>{duty}</li>
                ))}
              </ul>

              <div className="flex gap-4">
                <a
                  href={selectedPosition.applyLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-familyhub-orange text-white px-6 py-3 rounded-lg hover:bg-opacity-90 transition-colors"
                >
                  Apply Now
                </a>
                <button
                  onClick={closeModal}
                  className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
