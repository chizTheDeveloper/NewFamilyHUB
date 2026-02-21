import React from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Events Calendar | The FamilyHUB Foundation',
  description: 'View our upcoming events and programs on the FamilyHUB Foundation calendar. Stay updated with Communication 101 Series and other community events.',
  keywords: 'events calendar, community events, Communication 101 Series, FamilyHUB Foundation, immigrant families, workshops, programs',
  openGraph: {
    title: 'Events Calendar | The FamilyHUB Foundation',
    description: 'View our upcoming events and programs on the FamilyHUB Foundation calendar.',
    type: 'website',
  },
};

export default function Calendar() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Events Calendar</h1>
              <h3 className="text-xl md:text-2xl text-familyhub-orange font-semibold mb-6">
                Communication 101 Series
              </h3>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Stay updated with our upcoming events, workshops, and community programs designed to support immigrant families.
              </p>
            </div>

            {/* Calendar Container */}
            <div className="calendar-container">
              <iframe
                src="https://calendar.google.com/calendar/embed?wkst=1&bgcolor=%23fff6c8&ctz=America%2FToronto&showNav=1&showPrint=0&showTabs=0&showDate=1&showTitle=0&showCalendars=0&title=Event&src=Zmh1YmZvdW5kYXRpb25AZ21haWwuY29t&color=%23df4c14"
                className="responsive-iframe"
                style={{ border: 'none' }}
                frameBorder="0"
                scrolling="no"
                title="FamilyHUB Foundation Events Calendar"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Additional Information Section */}
      <section className="py-16 bg-familyhub-orange text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">Stay Connected</h2>
            <p className="text-lg mb-8 opacity-90">
              Don't miss out on our upcoming events and workshops. Follow our calendar to stay informed about all FamilyHUB Foundation activities.
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-calendar-alt text-white text-2xl"></i>
                </div>
                <h3 className="text-lg font-semibold mb-2">Regular Events</h3>
                <p className="text-sm opacity-90">Weekly and monthly programs for the community</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-users text-white text-2xl"></i>
                </div>
                <h3 className="text-lg font-semibold mb-2">Workshops</h3>
                <p className="text-sm opacity-90">Educational sessions and skill-building activities</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-heart text-white text-2xl"></i>
                </div>
                <h3 className="text-lg font-semibold mb-2">Community</h3>
                <p className="text-sm opacity-90">Social gatherings and networking opportunities</p>
              </div>
            </div>
          </div>
        </div>
      </section>


    </div>
  );
}
