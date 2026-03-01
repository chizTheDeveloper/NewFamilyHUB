'use client';

import { useState, useEffect } from 'react';

interface Event {
    id: string; // Live site uses Firestore string IDs
    title: string;
    date: string;
    category: number;
    content: string;
    image?: string;
    image_url?: string;
}

export default function AdminEvents() {
    const [events, setEvents] = useState<Event[]>([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
    const [itemToDelete, setItemToDelete] = useState<string | null>(null);
    const [title, setTitle] = useState('');
    const [eventDate, setEventDate] = useState('');
    const [content, setContent] = useState('');
    // Default to strict '0' for standard events
    const [category, setCategory] = useState('0');
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [currentImage, setCurrentImage] = useState('');
    const [editingId, setEditingId] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);

    const fetchEvents = async () => {
        try {
            const res = await fetch('/api/admin/events');
            if (res.ok) {
                const allEvents: Event[] = await res.json();
                // Filter out Gallery events (category 1)
                const standardEvents = allEvents.filter(e => e.category !== 1);
                setEvents(standardEvents);
            }
        } catch (error) {
            console.error('Failed to fetch events:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEvents();
    }, []);

    const handleDelete = async (id: string) => {
        setItemToDelete(id);
        setShowDeleteConfirm(true);
    };

    const confirmDelete = async () => {
        if (!itemToDelete) return;

        try {
            const url = `/api/admin/events/${itemToDelete}`;
            const res = await fetch(url, {
                method: 'DELETE',
            });
            if (res.ok) {
                fetchEvents();
            } else {
                const errData = await res.json().catch(() => ({}));
                alert(`Failed to delete event: ${errData.error || res.statusText}`);
            }
        } catch (error) {
            console.error('Error deleting:', error);
            alert('An error occurred while deleting the event');
        } finally {
            setShowDeleteConfirm(false);
            setItemToDelete(null);
        }
    };

    const resetForm = () => {
        setTitle('');
        setEventDate('');
        setContent('');
        setCategory('0');
        setImageFile(null);
        setCurrentImage('');
        setEditingId(null);
        setShowModal(false);
    };

    const handleEdit = (event: Event) => {
        setEditingId(event.id);
        setTitle(event.title);
        setEventDate(event.date);
        setContent(event.content);
        setCategory(event.category.toString());
        setCurrentImage(event.image_url || event.image || '');
        setShowModal(true);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (submitting) return; // Prevent double clicks

        setSubmitting(true);
        try {
            const formData = new FormData();
            formData.append('title', title);
            formData.append('event_date', eventDate);
            formData.append('content', content);
            formData.append('category', category);
            if (imageFile) {
                formData.append('image_file', imageFile);
            }

            const url = editingId
                ? `/api/admin/events/${editingId}`
                : '/api/admin/events';

            const method = editingId ? 'PUT' : 'POST';

            const res = await fetch(url, {
                method: method,
                body: formData,
            });

            if (res.ok) {
                resetForm();
                fetchEvents();
            } else {
                const errData = await res.json();
                alert(`Failed to ${editingId ? 'update' : 'create'} event: ${errData.error || 'Unknown error'}`);
            }
        } catch (error) {
            console.error('Error saving event:', error);
            alert('An error occurred while saving the event');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-bold text-familyhub-orange">Manage Events</h2>
                <button
                    onClick={() => {
                        resetForm();
                        setShowModal(true);
                    }}
                    className="bg-gray-900 hover:bg-black text-white px-6 py-2 rounded-lg flex items-center transition-colors"
                >
                    <i className="fas fa-plus mr-2"></i> Add Event
                </button>
            </div>

            <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {events.map((event) => (
                            <tr key={event.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{event.title}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{event.date}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    {event.category === 1 ? 'Gallery Event' : 'Standard'}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                    <button
                                        onClick={() => handleEdit(event)}
                                        className="text-blue-600 hover:text-blue-900 mr-4"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(event.id)}
                                        className="text-red-600 hover:text-red-900"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {events.length === 0 && !loading && (
                            <tr>
                                <td colSpan={4} className="px-6 py-4 text-center text-gray-500">No events found.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Custom Delete Confirmation Modal */}
            {showDeleteConfirm && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-[60]">
                    <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6 text-center">
                        <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <i className="fas fa-exclamation-triangle text-2xl"></i>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Confirm Delete</h3>
                        <p className="text-gray-500 mb-6">Are you sure you want to delete this event? This action cannot be undone.</p>
                        <div className="flex justify-center space-x-4">
                            <button
                                onClick={() => {
                                    setShowDeleteConfirm(false);
                                    setItemToDelete(null);
                                }}
                                className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg transition-colors font-semibold"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={confirmDelete}
                                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors font-semibold"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full p-8 max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-2xl font-bold text-gray-800">{editingId ? 'Edit Event' : 'Add New Event'}</h3>
                            <button onClick={resetForm} className="text-gray-500 hover:text-gray-700">
                                <i className="fas fa-times text-xl"></i>
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-gray-700 text-sm font-bold mb-2">Event Title</label>
                                <input
                                    type="text"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    className="w-full shadow appearance-none border rounded py-2 px-3 text-gray-700 leading-tight focus:border-familyhub-orange focus:outline-none"
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-gray-700 text-sm font-bold mb-2">Event Date</label>
                                    <input
                                        type="date"
                                        value={eventDate}
                                        onChange={(e) => setEventDate(e.target.value)}
                                        className="w-full shadow appearance-none border rounded py-2 px-3 text-gray-700 leading-tight focus:border-familyhub-orange focus:outline-none"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 text-sm font-bold mb-2">Category</label>
                                    <select
                                        value={category}
                                        onChange={(e) => setCategory(e.target.value)}
                                        className="w-full shadow appearance-none border rounded py-2 px-3 text-gray-700 leading-tight focus:border-familyhub-orange focus:outline-none"
                                    >
                                        <option value="0">Standard Event</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-gray-700 text-sm font-bold mb-2">Description</label>
                                <textarea
                                    value={content}
                                    onChange={(e) => setContent(e.target.value)}
                                    className="w-full shadow appearance-none border rounded py-2 px-3 text-gray-700 leading-tight focus:border-familyhub-orange focus:outline-none h-32"
                                    required
                                ></textarea>
                            </div>

                            <div>
                                <label className="block text-gray-700 text-sm font-bold mb-2">Event Image</label>
                                {editingId && currentImage && (
                                    <div className="mb-2">
                                        <p className="text-sm text-gray-500 mb-1">Current Image:</p>
                                        <img
                                            src={currentImage}
                                            alt="Current event"
                                            className="h-32 object-contain border rounded"
                                            onError={(e) => {
                                                // Fallback if image fails to load
                                                (e.target as HTMLImageElement).style.display = 'none';
                                            }}
                                        />
                                    </div>
                                )}
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => {
                                        if (e.target.files && e.target.files[0]) {
                                            setImageFile(e.target.files[0]);
                                        }
                                    }}
                                    className="w-full text-gray-700 border rounded py-2 px-3 focus:outline-none focus:border-familyhub-orange"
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
                                    {editingId ? 'Update Event' : 'Save Event'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
