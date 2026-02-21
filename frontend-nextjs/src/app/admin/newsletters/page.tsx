'use client';

import { useState, useEffect } from 'react';

interface Newsletter {
    id: number;
    title: string;
    edition: string;
    description?: string;
    file_type: string;
}

export default function AdminNewsletters() {
    const [newsletters, setNewsletters] = useState<Newsletter[]>([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);

    // Form State
    const [title, setTitle] = useState('');
    const [edition, setEdition] = useState('');
    const [description, setDescription] = useState('');
    const [fileType, setFileType] = useState('pdf');
    const [file, setFile] = useState<File | null>(null);

    const fetchNewsletters = async () => {
        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/newsletters`);
            if (res.ok) {
                const data = await res.json();
                setNewsletters(data);
            }
        } catch (error) {
            console.error('Failed to fetch newsletters:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchNewsletters();
    }, []);

    const handleDelete = async (id: number) => {
        if (!confirm('Are you sure you want to delete this newsletter?')) return;

        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/newsletters/${id}`, {
                method: 'DELETE',
            });
            if (res.ok) {
                fetchNewsletters();
            } else {
                alert('Failed to delete newsletter');
            }
        } catch (error) {
            console.error('Error deleting:', error);
        }
    };

    const resetForm = () => {
        setTitle('');
        setEdition('');
        setDescription('');
        setFileType('pdf');
        setFile(null);
        setShowModal(false);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!file) {
            alert('Please select a file');
            return;
        }

        try {
            const formData = new FormData();
            formData.append('title', title);
            formData.append('edition', edition); // YYYY-MM
            formData.append('description', description);
            formData.append('file_type', fileType);
            formData.append('file', file);

            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/newsletters`, {
                method: 'POST',
                body: formData,
            });

            if (res.ok) {
                resetForm();
                fetchNewsletters();
            } else {
                const errorData = await res.json();
                alert(`Failed to create newsletter: ${errorData.error || 'Unknown error'}`);
            }
        } catch (error) {
            console.error('Error saving newsletter:', error);
            alert('Error saving newsletter');
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-bold text-familyhub-orange">Manage Newsletters</h2>
                <button
                    onClick={() => {
                        resetForm();
                        setShowModal(true);
                    }}
                    className="bg-gray-900 hover:bg-black text-white px-6 py-2 rounded-lg flex items-center transition-colors"
                >
                    <i className="fas fa-plus mr-2"></i> Add Newsletter
                </button>
            </div>

            <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Edition</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {newsletters.map((nl) => (
                            <tr key={nl.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{nl.title}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{nl.edition}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 uppercase">{nl.file_type}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                    <button
                                        onClick={() => handleDelete(nl.id)}
                                        className="text-red-600 hover:text-red-900"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {newsletters.length === 0 && !loading && (
                            <tr>
                                <td colSpan={4} className="px-6 py-4 text-center text-gray-500">No newsletters found.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg shadow-xl max-w-lg w-full p-8">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-2xl font-bold text-gray-800">Add New Newsletter</h3>
                            <button onClick={resetForm} className="text-gray-500 hover:text-gray-700">
                                <i className="fas fa-times text-xl"></i>
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-gray-700 text-sm font-bold mb-2">Title</label>
                                <input
                                    type="text"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    className="w-full shadow appearance-none border rounded py-2 px-3 text-gray-700 leading-tight focus:border-familyhub-orange focus:outline-none"
                                    required
                                    placeholder="e.g. June 2025 Updates"
                                />
                            </div>

                            <div>
                                <label className="block text-gray-700 text-sm font-bold mb-2">Edition (Month)</label>
                                <input
                                    type="month"
                                    value={edition}
                                    onChange={(e) => setEdition(e.target.value)}
                                    className="w-full shadow appearance-none border rounded py-2 px-3 text-gray-700 leading-tight focus:border-familyhub-orange focus:outline-none"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-gray-700 text-sm font-bold mb-2">Type</label>
                                <select
                                    value={fileType}
                                    onChange={(e) => setFileType(e.target.value)}
                                    className="w-full shadow appearance-none border rounded py-2 px-3 text-gray-700 leading-tight focus:border-familyhub-orange focus:outline-none"
                                >
                                    <option value="pdf">PDF Document</option>
                                    <option value="image">Image / Poster</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-gray-700 text-sm font-bold mb-2">Description (Optional)</label>
                                <textarea
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    className="w-full shadow appearance-none border rounded py-2 px-3 text-gray-700 leading-tight focus:border-familyhub-orange focus:outline-none h-24"
                                ></textarea>
                            </div>

                            <div>
                                <label className="block text-gray-700 text-sm font-bold mb-2">Upload File</label>
                                <input
                                    type="file"
                                    accept={fileType === 'pdf' ? '.pdf' : 'image/*'}
                                    onChange={(e) => {
                                        if (e.target.files && e.target.files[0]) {
                                            setFile(e.target.files[0]);
                                        }
                                    }}
                                    className="w-full text-gray-700 border rounded py-2 px-3 focus:outline-none focus:border-familyhub-orange"
                                    required
                                />
                            </div>

                            <div className="flex justify-end pt-4">
                                <button
                                    type="button"
                                    onClick={resetForm}
                                    className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded mr-2 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="bg-familyhub-orange hover:bg-orange-600 text-white font-bold py-2 px-4 rounded transition-colors"
                                >
                                    Upload
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
