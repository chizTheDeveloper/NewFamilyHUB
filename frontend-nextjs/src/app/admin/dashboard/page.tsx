'use client';

import { useEffect, useState } from 'react';

interface Stats {
    total_events: number;
    total_resources: number;
    total_donations: number;
    total_blogs: number;
}

export default function AdminDashboard() {
    const [stats, setStats] = useState<Stats | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const baseUrl = process.env.NEXT_PUBLIC_API_URL;
                const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/stats`);
                if (res.ok) {
                    const data = await res.json();
                    setStats(data);
                }
            } catch (error) {
                console.error('Failed to fetch stats:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    if (loading) {
        return <div className="text-gray-600">Loading dashboard...</div>;
    }

    const statCards = [
        { title: 'Total Events', value: stats?.total_events || 0, icon: 'fas fa-calendar-check' },
        { title: 'Total Resources', value: stats?.total_resources || 0, icon: 'fas fa-book' },
        { title: 'Total Donations', value: `$${stats?.total_donations || 0}`, icon: 'fas fa-hand-holding-heart' },
        { title: 'Total Blog Posts', value: stats?.total_blogs || 0, icon: 'fas fa-newspaper' },
    ];

    return (
        <div>
            <h2 className="text-3xl font-bold text-familyhub-orange mb-8">Dashboard Overview</h2>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {statCards.map((stat, index) => (
                    <div key={index} className="bg-white p-6 rounded-lg shadow border-l-4 border-familyhub-orange flex items-center justify-between">
                        <div>
                            <p className="text-gray-500 text-sm uppercase tracking-wide font-semibold">{stat.title}</p>
                            <p className="text-3xl font-bold text-gray-800 mt-2">{stat.value}</p>
                        </div>
                        <div className="text-familyhub-orange opacity-20">
                            <i className={`${stat.icon} text-5xl`}></i>
                        </div>
                    </div>
                ))}
            </div>

            {/* Website Overview (Mock Chart) */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow">
                    <h3 className="text-xl font-bold text-familyhub-orange mb-6">Website Overview</h3>
                    <div className="h-64 bg-gray-50 flex items-end justify-between p-4 rounded border border-gray-100">
                        {/* Simple CSS Bar Chart Placeholder */}
                        {[35, 30, 60, 28, 35, 50, 10, 45, 60, 70, 40, 55].map((height, i) => (
                            <div key={i} className="w-full mx-1 bg-familyhub-orange opacity-80 hover:opacity-100 transition-opacity rounded-t" style={{ height: `${height}%` }}></div>
                        ))}
                    </div>
                    <p className="text-center text-gray-500 mt-4 text-sm">Monthly Visitor Traffic</p>
                </div>

                <div className="bg-white p-6 rounded-lg shadow">
                    <h3 className="text-xl font-bold text-familyhub-orange mb-6">Provincial Distribution</h3>
                    <div className="space-y-6">
                        <div className="flex items-center">
                            <span className="text-gray-600 w-20 font-medium">Ontario</span>
                            <div className="flex-1 bg-gray-100 rounded-full h-3 mx-4">
                                <div className="bg-familyhub-orange h-3 rounded-full" style={{ width: '50%' }}></div>
                            </div>
                            <span className="text-sm font-bold text-gray-600 w-8 text-right">50%</span>
                        </div>
                        <div className="flex items-center">
                            <span className="text-gray-600 w-20 font-medium">Alberta</span>
                            <div className="flex-1 bg-gray-100 rounded-full h-3 mx-4">
                                <div className="bg-familyhub-orange h-3 rounded-full" style={{ width: '30%' }}></div>
                            </div>
                            <span className="text-sm font-bold text-gray-600 w-8 text-right">30%</span>
                        </div>
                        <div className="flex items-center">
                            <span className="text-gray-600 w-20 font-medium">NB</span>
                            <div className="flex-1 bg-gray-100 rounded-full h-3 mx-4">
                                <div className="bg-familyhub-orange h-3 rounded-full" style={{ width: '20%' }}></div>
                            </div>
                            <span className="text-sm font-bold text-gray-600 w-8 text-right">20%</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
