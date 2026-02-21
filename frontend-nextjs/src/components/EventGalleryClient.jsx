'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getImageUrl } from '@/lib/utils';

export default function EventGalleryClient({ events, totalEvents }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');

  // Extract unique categories from events
  const categories = useMemo(() => {
    const cats = [...new Set(events.map(event => event.category || 'General'))];
    return cats.sort();
  }, [events]);

  // Filter events based on search term and category
  const filteredEvents = useMemo(() => {
    return events.filter(event => {
      const matchesSearch = event.event_title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           event.description?.toLowerCase().includes(searchTerm.toLowerCase());
      const eventCategory = event.category || 'General';
      const matchesCategory = categoryFilter === '' || eventCategory === categoryFilter;
      
      return matchesSearch && matchesCategory;
    });
  }, [events, searchTerm, categoryFilter]);

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString) return 'Date TBD';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <>
      {/* Search and Filter Section */}
      <section className="py-8 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-center">
            {/* Search Input */}
            <div className="relative w-full md:w-96">
              <input
                type="text"
                placeholder="Search events..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-familyhub-orange focus:border-transparent"
              />
              <svg 
                className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>

            {/* Category Filter */}
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-familyhub-orange focus:border-transparent"
            >
              <option value="">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Gallery Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          {filteredEvents.length > 0 ? (
            <>
              <div className="text-center mb-16">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Events in Pictures</h2>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                  Browse through our collection of event photos showcasing our vibrant community and the meaningful connections we've built.
                </p>
                <div className="mt-6">
                  <span className="text-familyhub-orange font-semibold">
                    Showing {filteredEvents.length} of {totalEvents} Event{totalEvents !== 1 ? 's' : ''}
                  </span>
                </div>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredEvents.map((event) => (
                  <Link key={event.id} href={`/event-gallery/${event.id}`} className="group block">
                    <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-lg">
                      {/* Cover Image */}
                      <div className="relative h-64">
                        {event.event_images && event.event_images.length > 0 ? (
                          <Image
                            src={getImageUrl(event.event_images[0], '/assets/images/event-placeholder.jpg')}
                            alt={event.event_title}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-110"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          />
                        ) : (
                          <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                            <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 002 2z" />
                            </svg>
                          </div>
                        )}
                        
                        {/* Category Badge */}
                        {event.category && (
                          <div className="absolute top-3 left-3">
                            <span className="bg-familyhub-orange text-white px-2 py-1 rounded-full text-xs font-medium">
                              {event.category}
                            </span>
                          </div>
                        )}

                        {/* Image count overlay */}
                        {event.event_images && event.event_images.length > 1 && (
                          <div className="absolute top-3 right-3 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-sm">
                            +{event.event_images.length - 1} more
                          </div>
                        )}
                      </div>
                      
                      <div className="p-6">
                        {/* Date */}
                        {event.event_date && (
                          <div className="text-sm text-gray-500 mb-2">
                            {formatDate(event.event_date)}
                          </div>
                        )}

                        {/* Title */}
                        <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-familyhub-orange transition-colors">
                          {event.event_title}
                        </h3>

                        {/* Description */}
                        {event.description && (
                          <p className="text-gray-600 text-sm leading-relaxed line-clamp-3 mb-4">
                            {event.description}
                          </p>
                        )}
                        
                        <div className="flex items-center justify-between">
                          <span className="text-familyhub-orange font-semibold text-sm">
                            {event.event_images ? event.event_images.length : 0} Photo{event.event_images && event.event_images.length !== 1 ? 's' : ''}
                          </span>
                          
                          <div className="flex items-center text-familyhub-orange font-medium text-sm">
                            <span>View Gallery</span>
                            <svg 
                              className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" 
                              fill="none" 
                              stroke="currentColor" 
                              viewBox="0 0 24 24"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-16">
              <div className="text-gray-400 mb-4">
                <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.47.881-6.08 2.33l-.926-.926C6.64 14.758 9.212 14 12 14c2.788 0 5.36.758 7.006 2.404l-.926.926A7.962 7.962 0 0012 15z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No events found</h3>
              <p className="text-gray-500">Try adjusting your search or filter criteria.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
