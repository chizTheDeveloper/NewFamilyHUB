'use client';

import { useState, useEffect } from "react";
import Link from "next/link";
import { apiService } from "@/lib/api";
import { getEventById } from "@/lib/data";
import EventDetailClient from "@/components/EventDetailClient";

interface GalleryDetailWrapperProps {
    id: string;
}

export default function GalleryDetailWrapper({ id }: GalleryDetailWrapperProps) {
    const [event, setEvent] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        async function fetchData() {
            try {
                const data = await apiService.getEventImages(id);
                setEvent(data);
            } catch (error) {
                console.log('API failed, using local event data for ID:', id);
                setEvent(getEventById(id));
            } finally {
                setIsLoading(false);
            }
        }
        fetchData();
    }, [id]);

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-familyhub-orange"></div>
            </div>
        );
    }

    if (!event || !event.event_title) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold mb-4">Event Not Found</h2>
                    <Link href="/event-gallery" className="text-familyhub-orange hover:underline">
                        Back to Gallery
                    </Link>
                </div>
            </div>
        );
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
                        {event && 'title' in event && event.title && event.title !== event.event_title && (
                            <p className="text-xl mb-4">{event.title}</p>
                        )}
                        {event && 'content' in event && event.content && (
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
