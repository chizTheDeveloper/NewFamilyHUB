import { Metadata } from "next";
import BlogPostCard from "@/components/BlogPostCard";
import { blogApiService, type BlogPost } from "@/lib/blogApi";

export const metadata: Metadata = {
  title: "Blog - The FamilyHUB Foundation",
  description: "Read our latest blog posts featuring insights, tips, and stories for immigrant families in Canada.",
};

// This page uses SSG for optimal SEO and performance
export const revalidate = 3600; // Revalidate every hour

async function getBlogPosts(): Promise<BlogPost[]> {
  try {
    return await blogApiService.getPosts();
  } catch (error) {
    console.error('Failed to fetch blog posts:', error);
    return [];
  }
}

export default async function BlogIndex() {
  const posts = await getBlogPosts();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-familyhub-orange text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Blog</h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            Insights, tips, and stories to help immigrant families thrive in Canada
          </p>
        </div>
      </section>

      {/* Blog Posts Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Latest Posts</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Discover valuable resources, success stories, and practical advice for your journey in Canada.
            </p>
          </div>

          {posts.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <BlogPostCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">No Blog Posts Available</h3>
              <p className="text-gray-600 max-w-md mx-auto">
                We're working on creating valuable content for our community. Check back soon for our latest blog posts!
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Subscription CTA */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Stay Updated</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter to receive the latest blog posts, community updates, and valuable resources directly in your inbox.
          </p>
          <div className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-familyhub-orange focus:border-transparent"
              />
              <button className="bg-familyhub-orange text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors font-semibold">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
