import React from 'react';
import Link from 'next/link';

export const metadata = {
    title: 'CyberSmart Ambassadors | FamilyHUB',
    description: 'Empowering teens to lead, protect, and uplift their peers in today\'s digital world.',
};

export default function CyberSmartPage() {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <section className="bg-familyhub-orange py-20 px-4 sm:px-6 lg:px-8 text-center text-white">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">
                    CyberSmart Ambassadors
                </h1>
                <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8">
                    Empowering teens to lead, protect, and uplift their peers in today's digital world.
                </p>
                <Link
                    href="/cybersmart/join"
                    className="inline-block bg-black text-white font-bold py-3 px-8 rounded-full hover:bg-gray-800 transition-colors duration-300"
                >
                    Join the Movement
                </Link>
            </section>

            {/* Who Are CyberSmart Ambassadors? Section */}
            <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                    Who Are CyberSmart Ambassadors?
                </h2>
                <p className="text-gray-700 text-lg mb-12 max-w-5xl leading-relaxed">
                    CyberSmart Ambassadors are trained teens who serve as peer leaders, role models, and advocates for online safety, digital responsibility, and mental well-being. They support fellow youth by promoting positive online behavior, identifying risks such as cyberbullying and scams, and guiding peers to trusted support when needed.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Peer Leadership Card */}
                    <div className="bg-white p-6 rounded-lg shadow-lg border-t-4 border-familyhub-orange hover:shadow-xl transition-shadow">
                        <h3 className="text-xl font-bold text-familyhub-orange mb-3">
                            Peer Leadership
                        </h3>
                        <p className="text-gray-600">
                            Ambassadors lead by example, modeling respectful and responsible online behavior while supporting their peers.
                        </p>
                    </div>

                    {/* Digital Safety Card */}
                    <div className="bg-white p-6 rounded-lg shadow-lg border-t-4 border-familyhub-orange hover:shadow-xl transition-shadow">
                        <h3 className="text-xl font-bold text-familyhub-orange mb-3">
                            Digital Safety
                        </h3>
                        <p className="text-gray-600">
                            They help raise awareness about online risks such as cyberbullying, phishing, scams, and privacy concerns.
                        </p>
                    </div>

                    {/* Mental Well-Being Card */}
                    <div className="bg-white p-6 rounded-lg shadow-lg border-t-4 border-familyhub-orange hover:shadow-xl transition-shadow">
                        <h3 className="text-xl font-bold text-familyhub-orange mb-3">
                            Mental Well-Being
                        </h3>
                        <p className="text-gray-600">
                            Ambassadors encourage healthy digital habits and help connect peers to trusted adults or resources when support is needed.
                        </p>
                    </div>
                </div>
            </section>

            {/* What Do Ambassadors Do? Section */}
            <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <h2 className="text-3xl font-bold text-gray-900 mb-8">
                    What Do Ambassadors Do?
                </h2>
                <ul className="space-y-4 text-gray-700 text-lg sm:ml-4">
                    <li className="flex items-start">
                        <p>Promote positive and respectful online behavior</p>
                    </li>
                    <li className="flex items-start">
                        <p>Support peers experiencing cyberbullying or online harm</p>
                    </li>
                    <li className="flex items-start">
                        <p>Educate youth on privacy, digital footprints, and scams</p>
                    </li>
                    <li className="flex items-start">
                        <p>Encourage help-seeking and connection to trusted support</p>
                    </li>
                    <li className="flex items-start">
                        <p>Participate in school or community awareness activities</p>
                    </li>
                </ul>
            </section>

            {/* Footer CTA Section */}
            {/* Using a partial background or margin to separate from the list above if needed, but the image shows it distinct */}
            <section className="bg-familyhub-orange py-20 px-4 sm:px-6 lg:px-8 text-center text-white mt-8 mb-16 mx-4 md:mx-8 rounded-lg">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Join the Movement
                    </h2>
                    <p className="text-lg mb-8">
                        Are you passionate about making the internet a safer place for youth? Become a CyberSmart Youth Ambassador and make a difference.
                    </p>
                    <Link
                        href="/cybersmart/join"
                        className="inline-block bg-white text-familyhub-orange font-bold py-3 px-8 rounded-full hover:bg-gray-100 transition-colors duration-300"
                    >
                        Apply Now
                    </Link>
                </div>
            </section>
        </div>
    );
}
