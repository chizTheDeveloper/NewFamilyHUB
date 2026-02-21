import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Moms with Teens - The FamilyHUB Foundation',
  description: 'Join our supportive community of mothers navigating the challenges and joys of raising teenagers. Monthly meetups for connection, support, and shared wisdom.',
  keywords: 'moms with teens, parenting teenagers, mother support group, teen parenting, family support',
};

export default function MomsWithTeensPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Banner */}
      <section className="relative">
        <div className="w-full">
          <Image
            src="/assets/images/mwt-banner.jpg" // Keeping existing banner
            alt="Moms with Teens Banner"
            width={1200}
            height={400}
            className="w-full h-64 md:h-80 lg:h-96 object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white text-center shadow-lg">
              Moms With Teens
            </h1>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">

            {/* Title */}
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-familyhub-orange mb-2">
                Moms With Teens (Moms Inspiring Moms)
              </h2>
            </div>

            {/* Introduction */}
            <div className="prose prose-lg max-w-none mb-12 text-gray-700">
              <p className="leading-relaxed mb-6">
                Every second Saturday of the month, at 10 a.m. sharp, five to ten mothers gathered at the corner table of a coffee shop or looked for a quiet place to Zoom chat. They called themselves the Moms With Teens Club not because they had all the time in the world but because they knew the power of keeping them sane.
              </p>
              <p className="leading-relaxed font-semibold">
                Each mom came with a different story but shared the same chaos: Teenagers.
              </p>
            </div>

            {/* Meet the Moms Section */}
            <div className="mb-16 bg-white p-8 rounded-2xl shadow-sm border border-orange-100">
              <h3 className="text-2xl font-bold text-familyhub-orange mb-8 text-center border-b pb-4">
                Meet the Moms
              </h3>

              <div className="grid gap-6">
                <div className="flex flex-col md:flex-row gap-4 items-start">
                  <div className="flex-1">
                    <p className="text-gray-700"><strong className="text-lg text-gray-900 block mb-1">Sasha</strong> a single mom raising a son who barely looked up from his phone. “He grunts instead of speaking now,” she’d joke, though behind her eyes was a mix of love and worry.</p>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row gap-4 items-start">
                  <div className="flex-1">
                    <p className="text-gray-700"><strong className="text-lg text-gray-900 block mb-1">Nina</strong> had twin daughters who were brilliant—but at war with each other every other week. “My house sounds like a courtroom and a concert all at once,” she often said.</p>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row gap-4 items-start">
                  <div className="flex-1">
                    <p className="text-gray-700"><strong className="text-lg text-gray-900 block mb-1">Carmen</strong> was raising a teen boy with anxiety and a young daughter who adored him. She wrestled daily with how to support one child without neglecting the other.</p>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row gap-4 items-start">
                  <div className="flex-1">
                    <p className="text-gray-700"><strong className="text-lg text-gray-900 block mb-1">Lily</strong> a schoolteacher, had the “quiet rebel.” Her daughter never yelled, never slammed doors but slowly shut her out with silence. “It’s like I’m no longer her safe space, and I don’t know when that happened.”</p>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row gap-4 items-start">
                  <div className="flex-1">
                    <p className="text-gray-700"><strong className="text-lg text-gray-900 block mb-1">Jules</strong> the jokester, who said her teen son was allergic to laundry and commitment. But everyone knew Jules cried in her car when he had his first heartbreak.</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-100 text-gray-700 space-y-4 italic bg-orange-50 p-6 rounded-lg">
                <p>
                  They laughed. They cried. They listened without judgment. Sometimes they brought their teens' notes, memes, or even screenshots of bizarre texts. They swapped stories, books, and battle plans. When one of them felt like they were failing, the others reminded her of everything she was doing right.
                </p>
                <p>
                  Over time, their meetups became lifelines. They didn’t have all the answers, but together, they created a map—one full of detours, but always leading back to love, resilience, and the reminder that motherhood, especially with teens, was never meant to be walked alone.
                </p>
                <p className="font-semibold text-familyhub-orange">
                  And every month, that little cafe/Zoom call became their therapy room, their war room, and their chapel of hope.
                </p>
              </div>
            </div>

            {/* Connection Section */}
            <div className="mb-16">
              <h3 className="text-2xl md:text-3xl font-bold text-center text-gray-800 mb-8">
                If this sounds familiar, you're not alone.
              </h3>

              <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
                <p>
                  Raising teens can feel like an emotional rollercoaster for them and for us as moms. We’re constantly navigating shifting moods, long silences, unexpected blowups, and endless questions that often go unanswered. In the midst of guiding, supporting, and shaping them into kind, capable adults, it’s easy to lose sight of one essential thing: ourselves.
                </p>
                <p>
                  As much as we love our teens and want the very best for them, we also need to care for our own well-being.
                </p>
                <p className="font-medium text-lg text-familyhub-orange">
                  As much as we love our teens and want the best for them, we need to look out for ourselves too.
                </p>
              </div>
            </div>

            {/* Well-being Box */}
            <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl p-8 md:p-12 shadow-xl text-white mb-16 transform hover:scale-[1.01] transition-transform">
              <h4 className="text-2xl font-bold mb-4">Your well-being isn’t optional—it’s essential.</h4>
              <p className="text-lg leading-relaxed opacity-95">
                Because a well-charged, emotionally grounded, and supported mom becomes the anchor in the home. She’s not perfect, but she’s present. And in the middle of slammed doors, late-night talks, and quiet car rides, her calm becomes the climate, her joy becomes the pulse, and her resilience becomes the blueprint.
              </p>
              <div className="mt-6 pt-6 border-t border-white/20">
                <p className="text-xl font-semibold">
                  We know the chaos doesn’t disappear overnight. But when moms feel seen, supported, and connected, the whole household shifts.
                </p>
              </div>
            </div>

            {/* Checkbox List */}
            <div className="mb-16 max-w-3xl mx-auto">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">So whether you’re:</h3>
              <ul className="space-y-4">
                {[
                  "navigating your teen’s first heartbreak,",
                  "managing screen time wars,",
                  "surviving silent standoffs,",
                  "or just wondering who that tall, moody person in your kitchen is,",
                  "kids wanting to run away,",
                  "desire to rather be in the midst of friends instead of being at home,",
                  "even getting involved in substance abuse."
                ].map((item, i) => (
                  <li key={i} className="flex items-start bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-green-100 text-green-500 flex items-center justify-center mr-4">
                      <i className="fas fa-check"></i>
                    </span>
                    <span className="text-gray-700 text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Final CTA */}
            <div className="text-center space-y-8">
              <div className="space-y-4">
                <h3 className="text-3xl font-bold text-gray-800">Just remember: <span className="text-familyhub-orange">you are not alone.</span></h3>
                <p className="text-xl text-gray-600">And it’s okay to take time to fill your cup, ask for help, and be honest about how you feel.</p>
                <p className="text-xl text-gray-600 font-medium">Because when we nurture the woman behind the mom, we raise not just stronger kids but stronger families.</p>
              </div>

              <div className="py-8">
                <Link
                  href="/moms_with_teens_signup"
                  className="inline-block bg-familyhub-orange text-white text-xl font-bold py-4 px-12 rounded-full shadow-lg hover:bg-orange-600 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  Join Us Today
                </Link>
                <p className="mt-4 text-gray-500 italic">Join us as we navigate life together as resilient moms.</p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
