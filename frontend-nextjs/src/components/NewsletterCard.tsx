import Link from 'next/link';
import { Calendar, Tag, ArrowRight } from 'lucide-react';

interface NewsletterCardProps {
  id: number;
  title: string;
  publication_date: string;
  summary: string;
  category: string;
  url: string;
}

export default function NewsletterCard({
  id,
  title,
  publication_date,
  summary,
  category,
  url,
}: NewsletterCardProps) {
  // Format publication date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const options: Intl.DateTimeFormatOptions = {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    };
    return date.toLocaleDateString('en-US', options);
  };

  // Get category color
  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'Events': 'bg-blue-100 text-blue-800',
      'Programs': 'bg-green-100 text-green-800',
      'Announcements': 'bg-purple-100 text-purple-800',
      'Community': 'bg-orange-100 text-orange-800',
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group border border-gray-100">
      {/* Header with category and date */}
      <div className="p-6 pb-4">
        <div className="flex items-center justify-between mb-4">
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(category)}`}>
            <Tag className="w-3 h-3 mr-1" />
            {category}
          </span>
          <div className="flex items-center text-sm text-gray-500">
            <Calendar className="w-4 h-4 mr-1" />
            {formatDate(publication_date)}
          </div>
        </div>

        {/* Newsletter Title */}
        <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-familyhub-orange transition-colors duration-200">
          {title}
        </h3>

        {/* Summary */}
        <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-3">
          {summary}
        </p>

        {/* Call-to-Action Button */}
        <div className="flex justify-between items-center">
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-familyhub-orange hover:text-orange-600 font-semibold text-sm transition-colors duration-200 group-hover:translate-x-1 transform"
          >
            View Issue
            <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
          </a>

          <div className="text-xs text-gray-400 uppercase tracking-wide">
            Newsletter
          </div>
        </div>
      </div>

      {/* Hover effect border */}
      <div className="h-1 bg-gradient-to-r from-orange-400 via-familyhub-orange to-orange-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
    </div>
  );
}
