'use client';

import Link from 'next/link';

export default function AdminResources() {
    const resources = [
        { name: 'What to Know', slug: 'what-to-know', icon: 'fas fa-info-circle', description: 'Manage content for the "What to Know" page.' },
        { name: 'Scholarships', slug: 'scholarships', icon: 'fas fa-graduation-cap', description: 'Manage content for the "Scholarships" page.' },
        { name: 'Tutoring', slug: 'tutoring', icon: 'fas fa-chalkboard-teacher', description: 'Manage content for the "Tutoring" page.' },
        { name: 'Blog', path: '/admin/blogs', icon: 'fas fa-newspaper', description: 'Manage blog posts and nuggets.' },
        { name: 'Newsletter', path: '/admin/newsletters', icon: 'fas fa-paper-plane', description: 'Manage newsletters and subscribers.' },
        { name: 'Careers', path: '/admin/resources/careers', icon: 'fas fa-briefcase', description: 'Manage volunteer and committee positions.' },
    ];

    return (
        <div>
            <h2 className="text-3xl font-bold text-familyhub-orange mb-8">Manage Resources</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {resources.map((res) => (
                    <Link
                        key={res.name}
                        href={res.path || `/admin/resources/${res.slug}`}
                        className="block h-full"
                    >
                        <div className="bg-white rounded-lg shadow-md p-6 h-full hover:shadow-lg transition-shadow border border-gray-100 hover:border-familyhub-orange">
                            <div className="flex items-center mb-4">
                                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-familyhub-orange mr-4">
                                    <i className={`${res.icon} text-xl`}></i>
                                </div>
                                <h3 className="text-xl font-bold text-gray-800">{res.name}</h3>
                            </div>
                            <p className="text-gray-600">{res.description}</p>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
