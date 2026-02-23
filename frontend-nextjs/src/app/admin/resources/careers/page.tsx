'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Position {
    id: number;
    title: string;
    term: string;
    description: string;
    duties: string[];
    icon: string;
    applyLink: string;
}

interface CareersData {
    volunteer_positions: Position[];
    committee_positions: Position[];
}

export default function AdminCareers() {
    const [data, setData] = useState<CareersData>({ volunteer_positions: [], committee_positions: [] });
    const [loading, setLoading] = useState(true);
    const [pageContent, setPageContent] = useState<any>(null);
    const [editingPosition, setEditingPosition] = useState<Position | null>(null);
    const [editingType, setEditingType] = useState<'volunteer' | 'committee'>('volunteer');
    const [isAdding, setIsAdding] = useState(false);

    useEffect(() => {
        fetchCareersData();
    }, []);

    const fetchCareersData = async () => {
        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/pages/careers`);
            if (res.ok) {
                const content = await res.json();
                setPageContent(content);
                if (content.structured_data) {
                    setData(content.structured_data);
                }
            }
        } catch (error) {
            console.error('Error fetching careers data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async (position: Position) => {
        const newData = { ...data };
        const listKey = editingType === 'volunteer' ? 'volunteer_positions' : 'committee_positions';

        if (isAdding) {
            // Generate a simple numeric ID if it doesn't exist, or use timestamp
            const newId = Math.max(0, ...newData[listKey].map(p => p.id)) + 1;
            const newPosition = { ...position, id: newId };
            newData[listKey] = [...newData[listKey], newPosition];
        } else {
            newData[listKey] = newData[listKey].map(p => p.id === position.id ? position : p);
        }

        await updatePageContent(newData);
        setEditingPosition(null);
        setIsAdding(false);
    };

    const handleDelete = async (type: 'volunteer' | 'committee', id: number) => {
        if (!confirm('Are you sure you want to delete this position?')) return;

        const newData = { ...data };
        const listKey = type === 'volunteer' ? 'volunteer_positions' : 'committee_positions';
        newData[listKey] = newData[listKey].filter(p => p.id !== id);

        await updatePageContent(newData);
    };

    const updatePageContent = async (newData: CareersData) => {
        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/pages/careers`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    title: pageContent?.title || 'Careers & Volunteering',
                    content: pageContent?.content || '',
                    structured_data: newData
                })
            });

            if (res.ok) {
                setData(newData);
                alert('Saved successfully!');
            } else {
                alert('Failed to save.');
            }
        } catch (error) {
            console.error('Error saving data:', error);
            alert('Error saving data.');
        }
    };

    const openEditModal = (position: Position | null, type: 'volunteer' | 'committee') => {
        setEditingType(type);
        setIsAdding(!position);
        setEditingPosition(position || {
            id: 0,
            title: '',
            term: '',
            description: '',
            duties: [],
            icon: 'fas fa-briefcase',
            applyLink: ''
        });
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">Manage Careers & Volunteering</h1>

            </div>

            <div className="mb-12">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-bold text-gray-800">Volunteer Positions</h2>
                    <button
                        onClick={() => openEditModal(null, 'volunteer')}
                        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                    >
                        <i className="fas fa-plus mr-2"></i> Add Volunteer
                    </button>
                </div>
                <div className="bg-white shadow rounded-lg overflow-hidden">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Term</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {data.volunteer_positions.map((p) => (
                                <tr key={p.id}>
                                    <td className="px-6 py-4 whitespace-nowrap">{p.title}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">{p.term}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <button onClick={() => openEditModal(p, 'volunteer')} className="text-indigo-600 hover:text-indigo-900 mr-4">Edit</button>
                                        <button onClick={() => handleDelete('volunteer', p.id)} className="text-red-600 hover:text-red-900">Delete</button>
                                    </td>
                                </tr>
                            ))}
                            {data.volunteer_positions.length === 0 && (
                                <tr>
                                    <td colSpan={3} className="px-6 py-4 text-center text-gray-500">No volunteer positions found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <div>
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-bold text-gray-800">Committee Positions</h2>
                    <button
                        onClick={() => openEditModal(null, 'committee')}
                        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                    >
                        <i className="fas fa-plus mr-2"></i> Add Committee
                    </button>
                </div>
                <div className="bg-white shadow rounded-lg overflow-hidden">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Term</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {data.committee_positions.map((p) => (
                                <tr key={p.id}>
                                    <td className="px-6 py-4 whitespace-nowrap">{p.title}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">{p.term}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <button onClick={() => openEditModal(p, 'committee')} className="text-indigo-600 hover:text-indigo-900 mr-4">Edit</button>
                                        <button onClick={() => handleDelete('committee', p.id)} className="text-red-600 hover:text-red-900">Delete</button>
                                    </td>
                                </tr>
                            ))}
                            {data.committee_positions.length === 0 && (
                                <tr>
                                    <td colSpan={3} className="px-6 py-4 text-center text-gray-500">No committee positions found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {editingPosition && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
                    <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full p-6 m-4 max-h-[90vh] overflow-y-auto">
                        <h3 className="text-xl font-bold mb-4">{isAdding ? 'Add' : 'Edit'} {editingType === 'volunteer' ? 'Volunteer' : 'Committee'} Position</h3>
                        <form onSubmit={(e) => { e.preventDefault(); handleSave(editingPosition); }}>
                            <div className="mb-4">
                                <label className="block text-sm font-bold mb-2">Title</label>
                                <input
                                    type="text"
                                    className="w-full border rounded px-3 py-2"
                                    value={editingPosition.title}
                                    onChange={(e) => setEditingPosition({ ...editingPosition, title: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block text-sm font-bold mb-2">Term</label>
                                <input
                                    type="text"
                                    className="w-full border rounded px-3 py-2"
                                    value={editingPosition.term}
                                    onChange={(e) => setEditingPosition({ ...editingPosition, term: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block text-sm font-bold mb-2">Icon (FontAwesome class)</label>
                                <input
                                    type="text"
                                    className="w-full border rounded px-3 py-2"
                                    value={editingPosition.icon}
                                    onChange={(e) => setEditingPosition({ ...editingPosition, icon: e.target.value })}
                                />
                                <small className="text-gray-500">e.g., fas fa-bullhorn</small>
                            </div>
                            <div className="mb-4">
                                <label className="block text-sm font-bold mb-2">Apply Link</label>
                                <input
                                    type="text"
                                    className="w-full border rounded px-3 py-2"
                                    value={editingPosition.applyLink}
                                    onChange={(e) => setEditingPosition({ ...editingPosition, applyLink: e.target.value })}
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block text-sm font-bold mb-2">Description</label>
                                <textarea
                                    className="w-full border rounded px-3 py-2 h-24"
                                    value={editingPosition.description}
                                    onChange={(e) => setEditingPosition({ ...editingPosition, description: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block text-sm font-bold mb-2">Duties (One per line)</label>
                                <textarea
                                    className="w-full border rounded px-3 py-2 h-32"
                                    value={editingPosition.duties.join('\n')}
                                    onChange={(e) => setEditingPosition({ ...editingPosition, duties: e.target.value.split('\n') })}
                                />
                            </div>

                            <div className="flex justify-end gap-2">
                                <button
                                    type="button"
                                    onClick={() => setEditingPosition(null)}
                                    className="bg-gray-300 text-gray-800 px-4 py-2 rounded hover:bg-gray-400"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                                >
                                    Save
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
