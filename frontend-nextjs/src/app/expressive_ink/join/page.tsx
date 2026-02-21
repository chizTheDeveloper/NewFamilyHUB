import React from 'react';

export const metadata = {
    title: 'Join Expressive Ink | FamilyHUB',
    description: 'Register for our creative writing program to support mental health and emotional well-being.',
};

export default function ExpressiveInkJoinPage() {
    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <div className="bg-white shadow-xl rounded-lg overflow-hidden">
                    <div className="bg-familyhub-orange py-6 px-8">
                        <h1 className="text-2xl font-bold text-white text-center">
                            Expressive Ink Registration
                        </h1>
                    </div>
                    <div className="p-4 md:p-8">
                        <div className="relative w-full overflow-hidden" style={{ paddingTop: '150%' }}>
                            <iframe
                                src="https://docs.google.com/forms/d/e/1FAIpQLSfZ2QaHb0Z-FTxE6RqOa9yQ8PuEM8rxo6ADadLOQaJW8YJ63Q/viewform?embedded=true"
                                className="absolute top-0 left-0 w-full h-full border-0"
                                title="Expressive Ink Registration Form"
                            >
                                Loading…
                            </iframe>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
