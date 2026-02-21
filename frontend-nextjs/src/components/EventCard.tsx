import Image from 'next/image';
import Link from 'next/link';
import { CalendarDays, MapPin, Monitor } from 'lucide-react';

interface EventCardProps {
  id: string;
  title: string;
  date: string;
  endDate?: string;
  location: string;
  summary: string;
  posterUrl: string;
  registrationUrl: string;
}

export default function EventCard({
  id,
  title,
  date,
  endDate,
  location,
  summary,
  posterUrl,
  registrationUrl,
}: EventCardProps) {
  // Format date and time
  const formatDateTime = (dateString: string, endDateString?: string) => {
    const startDate = new Date(dateString);
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    };
    
    const timeOptions: Intl.DateTimeFormatOptions = {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    };

    const formattedDate = startDate.toLocaleDateString('en-US', options);
    const startTime = startDate.toLocaleTimeString('en-US', timeOptions);
    
    if (endDateString) {
      const endDate = new Date(endDateString);
      const endTime = endDate.toLocaleTimeString('en-US', timeOptions);
      return `${formattedDate} | ${startTime} - ${endTime}`;
    }
    
    return `${formattedDate} | ${startTime}`;
  };

  // Determine if location is online
  const isOnlineEvent = location.toLowerCase().includes('online') || 
                       location.toLowerCase().includes('virtual') || 
                       location.toLowerCase().includes('webinar');

  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
      {/* Event Poster */}
      <div className="relative h-64 w-full overflow-hidden">
        <Image
          src={posterUrl}
          alt={`${title} event poster`}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Content Section */}
      <div className="p-6">
        {/* Event Title */}
        <h3 className="text-xl font-bold text-gray-900 mb-4 line-clamp-2 group-hover:text-familyhub-orange transition-colors duration-200">
          {title}
        </h3>

        {/* Key Details */}
        <div className="space-y-3 mb-4">
          {/* Date & Time */}
          <div className="flex items-start gap-3">
            <CalendarDays className="w-5 h-5 text-familyhub-orange mt-0.5 flex-shrink-0" />
            <span className="text-sm text-gray-700 leading-relaxed">
              {formatDateTime(date, endDate)}
            </span>
          </div>

          {/* Location */}
          <div className="flex items-start gap-3">
            {isOnlineEvent ? (
              <Monitor className="w-5 h-5 text-familyhub-orange mt-0.5 flex-shrink-0" />
            ) : (
              <MapPin className="w-5 h-5 text-familyhub-orange mt-0.5 flex-shrink-0" />
            )}
            <span className="text-sm text-gray-700 leading-relaxed">
              {location}
            </span>
          </div>
        </div>

        {/* Summary */}
        <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-3">
          {summary}
        </p>

        {/* Call-to-Action Button */}
        <div className="flex justify-center">
          <Link
            href={registrationUrl}
            target={registrationUrl.startsWith('http') ? '_blank' : '_self'}
            rel={registrationUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
            className="inline-flex items-center justify-center w-full bg-familyhub-orange hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-familyhub-orange focus:ring-offset-2"
          >
            Register Now
            <svg 
              className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}
