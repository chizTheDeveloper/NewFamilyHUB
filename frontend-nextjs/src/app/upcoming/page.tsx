'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import EventCard from '@/components/EventCard';
import FeaturedEvent from '@/components/FeaturedEvent';
import { type Event } from '@/lib/api';

export default function UpcomingEventsPage() {
  const [featuredEvent, setFeaturedEvent] = useState<Event | null>(null);
  const [otherEvents, setOtherEvents] = useState<Event[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchEvents() {
      try {
        const response = await fetch('/api/events');

        if (!response.ok) {
          throw new Error('Failed to fetch events');
        }

        const allEvents: Event[] = await response.json();

        // Process events: filter past events and sort chronologically
        // Process events: filter past events and sort chronologically
        const currentDate = new Date();
        currentDate.setHours(0, 0, 0, 0); // Normalize to midnight to include today's events

        const upcomingEvents = allEvents
          .filter(event => {
            const eventDate = new Date(event.date);
            // Adjust event date to ensure timezone doesn't mess up comparison if needed
            // But simple comparison should work if both refer to same day
            // We want to show events that are >= today (midnight)
            // event.date is likely YYYY-MM-DD which parses to UTC midnight
            // We need to be careful about timezones. simpler to compare date strings if possible, 
            // but for now let's just do >= normalized current date
            return eventDate >= currentDate;
          })
          .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

        // Split into featured event (first/closest) and other events
        const featured = upcomingEvents.length > 0 ? upcomingEvents[0] : null;
        const others = upcomingEvents.slice(1);

        setFeaturedEvent(featured);
        setOtherEvents(others);
      } catch (error) {
        console.error('Error fetching events:', error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchEvents();
  }, []);

  // Show loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-familyhub-orange mx-auto mb-4"></div>
          <p className="text-gray-600">Loading events...</p>
        </div>
      </div>
    );
  }

  // Handle case when no events are available
  if (!featuredEvent && otherEvents.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="bg-familyhub-orange text-white py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
              Upcoming Events at FamilyHUB
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto leading-relaxed opacity-90">
              Join our vibrant community for meaningful events designed to support, educate, and connect immigrant families across Canada
            </p>
          </div>
        </section>

        {/* No Events State */}
        <main className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center">
              <div className="bg-white rounded-2xl shadow-lg p-12">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">No Upcoming Events</h2>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  We're currently planning exciting new events for our community. Check back soon or subscribe to our newsletter to stay updated!
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button className="bg-familyhub-orange hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200">
                    Subscribe to Newsletter
                  </button>
                  <button className="border-2 border-familyhub-orange text-familyhub-orange hover:bg-familyhub-orange hover:text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200">
                    Contact Us
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Featured Event Section */}
      {featuredEvent && (
        <FeaturedEvent
          id={String(featuredEvent.id)}
          title={featuredEvent.title}
          date={featuredEvent.date}
          endDate={featuredEvent.endDate}
          location={featuredEvent.location || ''}
          summary={featuredEvent.summary || ''}
          posterUrl={featuredEvent.posterUrl || featuredEvent.image}
          registrationUrl={featuredEvent.registrationUrl || ''}
        />
      )}

      {/* Other Events Section */}
      {otherEvents.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Also Coming Up
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Don't miss these other exciting events happening in our community
              </p>
            </div>

            {/* Events Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {otherEvents.map((event) => (
                <EventCard
                  key={event.id}
                  id={String(event.id)}
                  title={event.title}
                  date={event.date}
                  endDate={event.endDate}
                  location={event.location || ''}
                  summary={event.summary || ''}
                  posterUrl={event.posterUrl || event.image}
                  registrationUrl={event.registrationUrl || ''}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Call to Action Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-r from-orange-400 via-familyhub-orange to-orange-500 rounded-2xl shadow-xl p-8 md:p-12 text-center max-w-4xl mx-auto text-white">
            <h2 className="text-3xl font-bold mb-4">Stay Connected with FamilyHUB</h2>
            <p className="text-lg mb-8 leading-relaxed opacity-90">
              Don't miss out on future events and community updates. Join our newsletter for the latest news, event announcements, and valuable resources for immigrant families.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/newsletters"
                className="bg-white text-familyhub-orange font-semibold py-3 px-8 rounded-lg transition-all duration-200 hover:shadow-lg hover:bg-gray-100"
              >
                Subscribe to Newsletter
              </Link>
              <Link
                href="/donate"
                className="border-2 border-white text-white hover:bg-white hover:text-familyhub-orange font-semibold py-3 px-8 rounded-lg transition-all duration-200"
              >
                Support Our Events
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
