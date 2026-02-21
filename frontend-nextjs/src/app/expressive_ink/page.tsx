import Image from "next/image";
import { Metadata } from "next";
import { apiService, type Nugget } from "@/lib/api";
import { handleApiError, formatDate, stripTags } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Expressive Ink",
  description: "Explore creative writing and storytelling through our Expressive Ink program, designed to support mental health and emotional well-being of teenagers.",
};

// This page uses SSG with revalidation for optimal SEO and performance
export const revalidate = 3600; // Revalidate every hour

async function getNuggets(): Promise<Nugget[]> {
  try {
    return await apiService.getNuggets();
  } catch (error) {
    return handleApiError(error, []);
  }
}

export default async function ExpressiveInk() {
  const nuggets = await getNuggets();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-familyhub-orange text-white py-20 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Expressive Ink</h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto">
          A creative writing program empowering teens to express themselves, strengthen emotional well-being, and find their voice.
        </p>
      </section>

      {/* Main Content Info Card */}
      <section className="py-12 px-4 -mt-10 mb-12">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-xl p-8 md:p-12 text-center relative z-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">What is Expressive Ink?</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-8">
            Expressive Ink is a creative writing club tailored to aid the mental health and emotional well-being of teenagers. Recognizing the
            tumultuous nature of adolescence, where emotions can be intense and self-expression difficult, the club utilizes creative writing as a
            therapeutic outlet. Its mission is to empower teens to explore their creativity, amplify their voices, and promote mental wellness through
            storytelling and poetic expression. The initiative seeks to inspire teenagers to engage in creative writing and design, with a central aim
            of embodying the wisdom of Phi 4:6-7 in their endeavors.
          </p>
          <a
            href="/expressive_ink/join"
            className="inline-block bg-familyhub-orange text-white font-bold py-3 px-8 rounded-full hover:opacity-90 transition-opacity"
          >
            Join Expressive Ink
          </a>
        </div>
      </section>

      {/* Program Details Section (Existing content styled to match) */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 mb-12 text-center">
              <div className="p-6 bg-gray-50 rounded-lg">
                <div className="text-3xl font-bold text-familyhub-orange mb-2">Weekly</div>
                <div className="text-lg font-semibold">Sessions</div>
                <p className="text-gray-600 mt-2">Every Saturday, 2-4 PM</p>
              </div>
              <div className="p-6 bg-gray-50 rounded-lg">
                <div className="text-3xl font-bold text-familyhub-orange mb-2">Ages</div>
                <div className="text-lg font-semibold">13-18</div>
                <p className="text-gray-600 mt-2">Open to all teenagers</p>
              </div>
              <div className="p-6 bg-gray-50 rounded-lg">
                <div className="text-3xl font-bold text-familyhub-orange mb-2">Free</div>
                <div className="text-lg font-semibold">Program</div>
                <p className="text-gray-600 mt-2">No cost to participate</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Writing Nuggets Section (Preserved) */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Writing Nuggets</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Discover inspiring pieces and creative expressions from our Expressive Ink participants.
            </p>
          </div>

          {nuggets.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {nuggets.map((nugget) => (
                <div key={nugget.id} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                  <div className="text-familyhub-orange text-sm font-semibold mb-2">
                    {formatDate(nugget.created_at)}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{nugget.title}</h3>
                  <div className="text-gray-600 mb-4">
                    <div dangerouslySetInnerHTML={{
                      __html: stripTags(nugget.content).substring(0, 200) + (nugget.content.length > 200 ? '...' : '')
                    }} />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <h3 className="text-xl text-gray-600">No nuggets available yet. Check back soon!</h3>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
