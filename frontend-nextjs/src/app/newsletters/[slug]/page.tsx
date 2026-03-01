import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Calendar, Tag, ArrowLeft, Mail } from 'lucide-react';
import { type NewsletterDetail } from '@/lib/api';
import ShareButton from '@/components/ShareButton';

interface NewsletterPageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Static Site Generation - fetch newsletter data at build time
async function getNewsletter(slug: string): Promise<NewsletterDetail | null> {
  try {
    // In production, this would be the full URL
    const baseUrl = process.env.NEXT_PUBLIC_API_URL;
    const response = await fetch(`${baseUrl}/newsletters/${slug}`);

    if (!response.ok) {
      return null;
    }

    return response.json();
  } catch (error) {
    console.error('Error fetching newsletter:', error);
    return null;
  }
}

export default async function NewsletterPage({ params }: NewsletterPageProps) {
  const { slug } = await params;
  const newsletter = await getNewsletter(slug);

  if (!newsletter) {
    notFound();
  }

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
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link
              href="/newsletters"
              className="inline-flex items-center text-familyhub-orange hover:text-orange-600 font-semibold transition-colors duration-200"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Newsletters
            </Link>

            <ShareButton
              title={newsletter.title}
              text="Check out this newsletter from FamilyHUB Foundation"
            />
          </div>
        </div>
      </header>

      {/* Newsletter Content */}
      <main className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Newsletter Header */}
            <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
              <div className="flex items-center justify-between mb-6">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(newsletter.category)}`}>
                  <Tag className="w-3 h-3 mr-1" />
                  {newsletter.category}
                </span>
                <div className="flex items-center text-sm text-gray-500">
                  <Calendar className="w-4 h-4 mr-1" />
                  {formatDate(newsletter.publication_date)}
                </div>
              </div>

              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                {newsletter.title}
              </h1>

              <div className="flex items-center text-sm text-gray-500">
                <Mail className="w-4 h-4 mr-1" />
                <span>Published by FamilyHUB Foundation</span>
              </div>
            </div>

            {/* Newsletter Body */}
            <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
              <div
                className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-headings:font-bold prose-p:text-gray-700 prose-p:leading-relaxed prose-ul:text-gray-700 prose-li:text-gray-700 prose-strong:text-gray-900"
                dangerouslySetInnerHTML={{ __html: newsletter.contentHtml }}
              />
            </div>

            {/* Call to Action */}
            <div className="bg-gradient-to-r from-orange-400 via-familyhub-orange to-orange-500 rounded-xl shadow-lg p-8 text-center text-white">
              <h2 className="text-2xl font-bold mb-4">Stay Updated</h2>
              <p className="text-lg mb-6 opacity-90">
                Don't miss future newsletters and community updates
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/newsletters"
                  className="bg-white text-familyhub-orange font-semibold py-3 px-6 rounded-lg transition-all duration-200 hover:shadow-lg hover:bg-gray-100"
                >
                  View All Newsletters
                </Link>
                <button className="border-2 border-white text-white hover:bg-white hover:text-familyhub-orange font-semibold py-3 px-6 rounded-lg transition-all duration-200">
                  Subscribe to Newsletter
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

// Generate static params for all newsletters
export async function generateStaticParams() {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_API_URL;
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/pages/resources`);

    if (!response.ok) {
      console.error('Failed to fetch newsletters for static params');
      return [
        { slug: 'welcome-to-familyhub' },
        { slug: 'community-updates' },
        { slug: 'volunteering-opportunities' }
      ];
    }

    const data = await response.json();
    const newsletters = data.newsletters || [];

    // Fallback slugs if API returns empty but we want some routes
    if (newsletters.length === 0) {
      return [
        { slug: 'welcome-to-familyhub' },
        { slug: 'community-updates' },
        { slug: 'volunteering-opportunities' }
      ];
    }

    return newsletters.map((newsletter: any) => ({
      slug: newsletter.slug || newsletter.id.toString()
    }));
  } catch (error) {
    console.error('Error generating static params for newsletters:', error);
    // Return minimum fallback paths to satisfy Next.js build
    return [
      { slug: 'welcome-to-familyhub' },
      { slug: 'community-updates' },
      { slug: 'volunteering-opportunities' }
    ];
  }
}
