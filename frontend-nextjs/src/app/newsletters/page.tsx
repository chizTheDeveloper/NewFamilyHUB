'use client';

import React, { useState, useMemo } from 'react';
import NewsletterCard from '@/components/NewsletterCard';
import { Search, Mail, Filter } from 'lucide-react';

interface Newsletter {
  id: number;
  title: string;
  edition: string;
  display_date: string;
  thumbnail: string;
  description: string;
  file_type: string;
  url: string;
  // Computed fields for UI
  category?: string;
}

// This would normally be fetched via getStaticProps, but for now we'll fetch client-side
export default function NewslettersPage() {
  const [newsletters, setNewsletters] = useState<Newsletter[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  // Fetch newsletters on component mount
  React.useEffect(() => {
    const fetchNewsletters = async () => {
      try {
        const response = await fetch('/api/newsletters');
        if (response.ok) {
          const data = await response.json();
          // Add default category since backend doesn't have it
          const enhancedData = data.map((item: any) => ({
            ...item,
            category: 'Community' // Default category
          }));
          setNewsletters(enhancedData);
        }
      } catch (error) {
        console.error('Error fetching newsletters:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchNewsletters();
  }, []);

  // Get unique categories
  const categories = useMemo(() => {
    // const cats = ['All', ...new Set(newsletters.map(newsletter => newsletter.category))];
    // return cats;
    return ['All', 'Community'];
  }, [newsletters]);

  // Filter newsletters based on Search and Category
  const filteredNewsletters = useMemo(() => {
    return newsletters.filter(newsletter => {
      const matchesSearch = (newsletter.title || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (newsletter.description || '').toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || newsletter.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [newsletters, searchTerm, selectedCategory]);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter subscription
    alert('Thank you for subscribing! (This is a demo)');
    setEmail('');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-familyhub-orange mx-auto mb-4"></div>
          <p className="text-gray-600">Loading newsletters...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-400 via-familyhub-orange to-orange-500 text-white py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <Mail className="w-5 h-5 mr-2" />
              <span className="text-sm font-semibold">Newsletter Archive</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Stay Connected with Our Community
            </h1>

            <p className="text-xl md:text-2xl mb-8 leading-relaxed opacity-90 max-w-3xl mx-auto">
              Access our complete archive of community updates, event announcements, and valuable resources for immigrant families
            </p>

            {/* Email Subscription Form */}
            <form onSubmit={handleSubscribe} className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 px-4 py-3 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/50"
                  required
                />
                <button
                  type="submit"
                  className="bg-white text-familyhub-orange font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white/50"
                >
                  Subscribe
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-8 bg-white border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Search Bar */}
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search newsletters..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-familyhub-orange focus:border-transparent"
              />
            </div>

            {/* Filter Chips */}
            <div className="flex items-center gap-2 flex-wrap">
              <Filter className="w-4 h-4 text-gray-500" />
              <span className="text-sm text-gray-600 mr-2">Filter by:</span>
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition-colors duration-200 ${selectedCategory === category
                    ? 'bg-familyhub-orange text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            {filteredNewsletters.length > 0 ? (
              <>
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    {searchTerm || selectedCategory !== 'All'
                      ? `Found ${filteredNewsletters.length} newsletter${filteredNewsletters.length !== 1 ? 's' : ''}`
                      : 'All Newsletters'
                    }
                  </h2>
                  <p className="text-gray-600 max-w-2xl mx-auto">
                    Browse our collection of community updates and stay informed about events, programs, and resources
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredNewsletters.map((newsletter) => (
                    <NewsletterCard
                      key={newsletter.id}
                      id={newsletter.id}
                      title={newsletter.title}
                      publication_date={newsletter.display_date || newsletter.edition}
                      summary={newsletter.description}
                      category={newsletter.category || 'Community'}
                      url={newsletter.url}
                    />
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center py-16">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Search className="w-12 h-12 text-gray-400" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">No newsletters found</h3>
                <p className="text-gray-600 mb-8">
                  Try adjusting your search terms or filter criteria
                </p>
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('All');
                  }}
                  className="bg-familyhub-orange hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
