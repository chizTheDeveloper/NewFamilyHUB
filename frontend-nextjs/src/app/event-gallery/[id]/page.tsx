import Link from "next/link";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { apiService } from "@/lib/api";
import { stripTags } from "@/lib/utils";
import { getEventById } from "@/lib/data";
import EventDetailClient from "@/components/EventDetailClient";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const { id } = await params;
    // Try API first, then fallback to local data
    let event;
    try {
      event = await apiService.getEventImages(parseInt(id));
    } catch (apiError) {
      event = getEventById(id);
    }

    if (event) {
      return {
        title: `${event.event_title} - Event Gallery`,
        description: `View photos from ${event.event_title}. ${'description' in event ? event.description?.substring(0, 150) || '' : ''}`,
      };
    }
  } catch (error) {
    // Fallback metadata
  }

  return {
    title: "Event Gallery",
    description: "View photos from our community events.",
  };
}


export async function generateStaticParams() {
  try {
    const response = await apiService.getGallery();
    if (!response || !response.gallery_data) {
      return [
        { id: '1' },
        { id: '2' }
      ];
    }
    const eventIds = Object.keys(response.gallery_data);
    if (eventIds.length === 0) {
      return [
        { id: '1' },
        { id: '2' }
      ];
    }
    return eventIds.map((id) => ({
      id: id,
    }));
  } catch (error) {
    console.error('Failed to generate static params for gallery:', error);
    return [
      { id: '1' },
      { id: '2' }
    ];
  }
}

async function getEventImages(id: number) {
  try {
    // Try API first
    return await apiService.getEventImages(id);
  } catch (error) {
    // Fallback to local data
    console.log('API failed, using local event data for ID:', id);
    return getEventById(id.toString());
  }
}

export default async function EventGalleryDetail({ params }: Props) {
  const { id } = await params;
  const eventId = parseInt(id);

  if (isNaN(eventId)) {
    notFound();
  }

  const event = await getEventImages(eventId);

  if (!event) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-familyhub-orange to-orange-600 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <nav className="mb-6">
              <Link href="/event-gallery" className="text-white hover:underline">
                ← Back to Gallery
              </Link>
            </nav>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{event.event_title}</h1>
            {'title' in event && event.title && event.title !== event.event_title && (
              <p className="text-xl mb-4">{event.title}</p>
            )}
            {'content' in event && event.content && (
              <div className="text-lg max-w-3xl mx-auto">
                <div dangerouslySetInnerHTML={{ __html: event.content }} />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Interactive Gallery with Tabs and Lightbox */}
      <EventDetailClient event={event} />

      {/* Related Events */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Explore More Events</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Check out photos from our other community events and see the impact we're making together.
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
