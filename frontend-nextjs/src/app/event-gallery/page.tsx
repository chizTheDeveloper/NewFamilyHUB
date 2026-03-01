'use client';

import { useState, useEffect } from "react";
import Link from "next/link";
import { apiService, type GalleryEvent } from "@/lib/api";
import { getGalleryData as getLocalGalleryData } from "@/lib/data";
import EventGalleryClient from "@/components/EventGalleryClient";

export default function EventGallery() {
  const [galleryData, setGalleryData] = useState<Record<string, GalleryEvent>>({});
  const [totalEvents, setTotalEvents] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await apiService.getGallery();
        setGalleryData(data.gallery_data || {});
        setTotalEvents(data.total_events || 0);
      } catch (error) {
        console.log('API failed, using local gallery data');
        const localData = getLocalGalleryData();
        setGalleryData(localData.gallery_data as Record<string, GalleryEvent>);
        setTotalEvents(localData.total_events);
      } finally {
        setIsLoading(false);
      }
    }
    fetchData();
  }, []);

  const events = Object.values(galleryData);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-familyhub-orange"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-familyhub-orange to-orange-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Event Gallery</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Explore moments from our community events and see the impact we're making together in supporting immigrant families.
          </p>
        </div>
      </section>

      {/* Gallery Section with Search and Filter */}
      <EventGalleryClient events={events} totalEvents={totalEvents} />

      {/* Call to Action */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Join Our Next Event</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Be part of our vibrant community! Attend our upcoming events and create new memories with fellow immigrant families.
          </p>
          <div className="flex justify-center">
            <Link
              href="/upcoming"
              className="bg-familyhub-orange text-white px-8 py-3 rounded-full hover:bg-orange-600 transition-colors font-semibold"
            >
              Upcoming Events
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
