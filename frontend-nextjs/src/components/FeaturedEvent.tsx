import Image from 'next/image';
import Link from 'next/link';
import { CalendarDays, MapPin, Monitor, Clock, Users } from 'lucide-react';

interface FeaturedEventProps {
  id: string;
  title: string;
  date: string;
  endDate?: string;
  location: string;
  summary: string;
  posterUrl: string;
  registrationUrl: string;
}

export default function FeaturedEvent({
  id,
  title,
  date,
  endDate,
  location,
  summary,
  posterUrl,
  registrationUrl,
}: FeaturedEventProps) {
  // Format date and time with more detail for featured event
  const formatDateTime = (dateString: string, endDateString?: string) => {
    const startDate = new Date(dateString);
    const now = new Date();
    const timeDiff = startDate.getTime() - now.getTime();
    const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));
    
    const dateOptions: Intl.DateTimeFormatOptions = {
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

    const formattedDate = startDate.toLocaleDateString('en-US', dateOptions);
    const startTime = startDate.toLocaleTimeString('en-US', timeOptions);
    
    let timeDisplay = `${formattedDate} at ${startTime}`;
    
    if (endDateString) {
      const endDate = new Date(endDateString);
      const endTime = endDate.toLocaleTimeString('en-US', timeOptions);
      timeDisplay += ` - ${endTime}`;
    }

    // Add countdown text
    let countdownText = '';
    if (daysDiff === 0) {
      countdownText = 'Today!';
    } else if (daysDiff === 1) {
      countdownText = 'Tomorrow';
    } else if (daysDiff > 0) {
      countdownText = `In ${daysDiff} days`;
    }

    return { timeDisplay, countdownText, daysDiff };
  };

  // Determine if location is online
  const isOnlineEvent = location.toLowerCase().includes('online') || 
                       location.toLowerCase().includes('virtual') || 
                       location.toLowerCase().includes('webinar');

  const { timeDisplay, countdownText, daysDiff } = formatDateTime(date, endDate);

  return (
    <section className="bg-gradient-to-br from-orange-400 via-familyhub-orange to-orange-500 text-white py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <div className="inline-flex items-center bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-4">
            <span className="text-sm font-semibold">🌟 Featured Event</span>
          </div>
          {countdownText && (
            <div className="inline-block bg-white text-familyhub-orange font-bold px-4 py-2 rounded-full text-lg mb-4">
              {countdownText}
            </div>
          )}
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          {/* Event Image */}
          <div className="order-2 lg:order-1">
            <div className="relative aspect-[4/5] max-w-md mx-auto lg:max-w-none rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src={posterUrl}
                alt={`${title} event poster`}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>
          </div>

          {/* Event Details */}
          <div className="order-1 lg:order-2 text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              {title}
            </h1>

            <div className="space-y-4 mb-8">
              {/* Date & Time */}
              <div className="flex items-center justify-center lg:justify-start gap-3">
                <div className="flex-shrink-0 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <CalendarDays className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <div className="font-semibold text-lg">{timeDisplay}</div>
                  {daysDiff > 0 && (
                    <div className="text-white/80 text-sm">Mark your calendar!</div>
                  )}
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center justify-center lg:justify-start gap-3">
                <div className="flex-shrink-0 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                  {isOnlineEvent ? (
                    <Monitor className="w-6 h-6" />
                  ) : (
                    <MapPin className="w-6 h-6" />
                  )}
                </div>
                <div className="text-left">
                  <div className="font-semibold text-lg">{location}</div>
                  <div className="text-white/80 text-sm">
                    {isOnlineEvent ? 'Join from anywhere' : 'See you there!'}
                  </div>
                </div>
              </div>
            </div>

            {/* Summary */}
            <p className="text-xl leading-relaxed mb-8 text-white/90 max-w-2xl mx-auto lg:mx-0">
              {summary}
            </p>

            {/* Call to Action */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                href={registrationUrl}
                target={registrationUrl.startsWith('http') ? '_blank' : '_self'}
                rel={registrationUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center justify-center bg-white text-familyhub-orange font-bold py-4 px-8 rounded-xl text-lg hover:bg-gray-100 transition-all duration-200 hover:shadow-xl hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-white/50"
              >
                Register Now - It's Free!
                <svg 
                  className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
              
              <button className="inline-flex items-center justify-center border-2 border-white text-white font-semibold py-4 px-8 rounded-xl text-lg hover:bg-white hover:text-familyhub-orange transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-white/50">
                <Users className="w-5 h-5 mr-2" />
                Share Event
              </button>
            </div>

            {/* Additional Info */}
            <div className="mt-8 p-4 bg-white/10 backdrop-blur-sm rounded-xl">
              <div className="flex items-center justify-center lg:justify-start gap-2 text-sm">
                <Clock className="w-4 h-4" />
                <span>Free registration • All families welcome • Refreshments provided</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
