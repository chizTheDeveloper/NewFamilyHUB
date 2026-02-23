import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { blogApiService, bloggerApiService, type BlogPost, type BlogPostWithContent } from "@/lib/blogApi";
import NewsletterCTA from "@/components/NewsletterCTA";
import BlogContent from "@/components/BlogContent";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const { slug } = await params;
    const post = await blogApiService.getPostBySlug(slug);
    return {
      title: `${post.title} - The FamilyHUB Foundation Blog`,
      description: post.summary,
      openGraph: {
        title: post.title,
        description: post.summary,
        images: post.feature_image_url ? [post.feature_image_url] : [],
        type: 'article',
        publishedTime: post.publication_date,
        authors: [post.author],
      },
    };
  } catch (error) {
    return {
      title: "Blog Post Not Found",
      description: "The requested blog post could not be found.",
    };
  }
}

export async function generateStaticParams() {
  try {
    const posts = await blogApiService.getPosts();

    // Fallback if API returns empty or fails
    if (!posts || posts.length === 0) {
      return [
        { slug: 'best-cities-in-canada-2025' },
        { slug: 'navigating-healthcare-in-canada' }
      ];
    }

    return posts.map((post) => ({
      slug: post.slug,
    }));
  } catch (error) {
    console.error('Failed to generate static params for blog posts:', error);
    return [
      { slug: 'best-cities-in-canada-2025' },
      { slug: 'navigating-healthcare-in-canada' }
    ];
  }
}

async function getBlogPostWithContent(slug: string): Promise<BlogPostWithContent | null> {
  try {
    // Step 1: Fetch post metadata from internal API
    const post = await blogApiService.getPostBySlug(slug);

    // Step 2: Fetch full content from Blogger API using the blogger_post_url
    const content = post.blogger_post_url
      ? await bloggerApiService.getPostContent(post.blogger_post_url)
      : post.summary || '';

    return {
      ...post,
      content
    };
  } catch (error) {
    console.error('Failed to fetch blog post:', error);
    return null;
  }
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const postWithContent = await getBlogPostWithContent(slug);

  if (!postWithContent) {
    notFound();
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <nav className="bg-gray-50 py-4">
        <div className="container mx-auto px-4">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-familyhub-orange">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-familyhub-orange">Blog</Link>
            <span>/</span>
            <span className="text-gray-900">{postWithContent.title}</span>
          </div>
        </div>
      </nav>

      {/* Article Header */}
      <article className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Feature Image */}
            {postWithContent.feature_image_url && (
              <div className="relative h-96 w-full mb-8 rounded-lg overflow-hidden">
                <Image
                  src={postWithContent.feature_image_url}
                  alt={postWithContent.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            )}

            {/* Article Meta */}
            <header className="mb-8">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                {postWithContent.title}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-gray-600 mb-6">
                <div className="flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <span>By {postWithContent.author}</span>
                </div>

                <div className="flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span>{formatDate(postWithContent.publication_date)}</span>
                </div>
              </div>

              {/* Summary */}
              <p className="text-xl text-gray-600 leading-relaxed">
                {postWithContent.summary}
              </p>
            </header>

            {/* Article Content */}
            <div className="prose prose-lg max-w-none">
              <BlogContent content={postWithContent.content} />
            </div>

            {/* Newsletter CTA */}
            <div className="mt-12 pt-8 border-t border-gray-200">
              <NewsletterCTA />
            </div>

            {/* Back to Blog */}
            <div className="mt-8 text-center">
              <Link
                href="/blog"
                className="inline-flex items-center text-familyhub-orange hover:text-orange-600 font-semibold"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back to Blog
              </Link>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
