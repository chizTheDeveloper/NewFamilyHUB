import React from 'react';

export const metadata = {
    title: 'Join CyberSmart Ambassadors | FamilyHUB',
    description: 'Register effectively to become a CyberSmart Ambassador.',
};

export default function CyberSmartJoinPage() {
    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <div className="bg-white shadow-xl rounded-lg overflow-hidden">
                    <div className="bg-familyhub-orange py-6 px-8">
                        <h1 className="text-2xl font-bold text-white text-center">
                            CyberSmart Ambassador Registration
                        </h1>
                    </div>
                    <div className="p-4 md:p-8">
                        <div className="relative w-full overflow-hidden" style={{ paddingTop: '150%' }}>
                            {/* Aspect ratio can be adjusted or removed if we prefer fixed height */}
                            <iframe
                                src="https://docs.google.com/forms/d/e/1FAIpQLSeWZ0Qu4fXGO_-R-XsVWGsxZh3dRCxxE_o9RVP1jFV8JKhYpQ/viewform?embedded=true"
                                className="absolute top-0 left-0 w-full h-full border-0"
                                title="CyberSmart Registration Form"
                            >
                                Loading…
                            </iframe>
                        </div>
                        {/* Fallback/Alternative for fixed height if aspect ratio is tricky with forms - Removed to keep code clean */}
                    </div>
                </div>
            </div>
        </div>
    );
}
