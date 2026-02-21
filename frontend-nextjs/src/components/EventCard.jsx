import Image from 'next/image';
import Link from 'next/link';

export default function EventCard({ event }) {
  // Format date for display
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <Link href={`/event-gallery/${event.id}`} className="group block">
      <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-lg">
        {/* Cover Image */}
        <div className="relative h-48 w-full">
          <Image
            src={event.coverImage}
            alt={event.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {/* Category Badge */}
          <div className="absolute top-3 left-3">
            <span className="bg-familyhub-orange text-white px-2 py-1 rounded-full text-xs font-medium">
              {event.category}
            </span>
          </div>
        </div>

        {/* Card Content */}
        <div className="p-6">
          {/* Date */}
          <div className="text-sm text-gray-500 mb-2">
            {formatDate(event.date)}
          </div>

          {/* Title */}
          <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-familyhub-orange transition-colors">
            {event.title}
          </h3>

          {/* Description */}
          <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
            {event.description}
          </p>

          {/* View Details Link */}
          <div className="mt-4 flex items-center text-familyhub-orange font-medium text-sm">
            <span>View Details</span>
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
    </Link>
  );
}
