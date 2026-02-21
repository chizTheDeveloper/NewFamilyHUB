import Link from "next/link";
import { Metadata } from "next";
import { apiService, type GalleryEvent } from "@/lib/api";
import { handleApiError } from "@/lib/utils";
import { getGalleryData as getLocalGalleryData } from "@/lib/data";
import EventGalleryClient from "@/components/EventGalleryClient";

export const metadata: Metadata = {
  title: "Event Gallery",
  description: "Browse photos from The FamilyHUB Foundation's events and see our community in action.",
};

// This page uses SSG with revalidation for optimal SEO and performance
export const revalidate = 1800; // Revalidate every 30 minutes

async function getGalleryData(): Promise<{ gallery_data: Record<string, GalleryEvent>; total_events: number }> {
  try {
    // Try to get data from API first
    return await apiService.getGallery();
  } catch (error) {
    // Fallback to local data if API fails
    console.log('API failed, using local gallery data');
    const localData = getLocalGalleryData();
    return {
      gallery_data: localData.gallery_data as Record<string, GalleryEvent>,
      total_events: localData.total_events
    };
  }
}

export default async function EventGallery() {
  const { gallery_data, total_events } = await getGalleryData();
  const events = Object.values(gallery_data);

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
      <EventGalleryClient events={events} totalEvents={total_events} />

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
