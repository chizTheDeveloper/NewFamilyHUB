'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Event {
    id: number;
    title: string;
    date: string;
    category: number;
    content: string;
    image_url?: string;
    event_image_urls?: string[];
}

export default function AdminGallery() {
    const [galleries, setGalleries] = useState<Event[]>([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);

    // Form States
    const [title, setTitle] = useState('');
    const [eventDate, setEventDate] = useState('');
    const [content, setContent] = useState('');
    const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);
    const [currentThumbnail, setCurrentThumbnail] = useState<string | null>(null);
    const [galleryFiles, setGalleryFiles] = useState<File[]>([]);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [existingImages, setExistingImages] = useState<string[]>([]);
    const [imagesToRemove, setImagesToRemove] = useState<string[]>([]);

    const fetchGalleries = async () => {
        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/events`);
            if (res.ok) {
                const data: Event[] = await res.json();
                // Filter for category 1 (Gallery items)
                const galleryItems = data.filter(item => item.category === 1);
                setGalleries(galleryItems);
            }
        } catch (error) {
            console.error('Failed to fetch galleries:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchGalleries();
    }, []);

    const handleDelete = async (id: number) => {
        if (!confirm('Are you sure you want to delete this gallery? This cannot be undone.')) return;

        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/events/${id}`, {
                method: 'DELETE',
            });
            if (res.ok) {
                fetchGalleries();
            } else {
                alert('Failed to delete gallery');
            }
        } catch (error) {
            console.error('Error deleting:', error);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const formData = new FormData();
            formData.append('title', title);
            formData.append('event_date', eventDate);
            formData.append('content', content);
            formData.append('category', '1'); // Fixed category for Gallery

            // Main thumbnail
            if (thumbnailFile) {
                formData.append('image_file', thumbnailFile);
            }

            // Multiple gallery images
            galleryFiles.forEach((file) => {
                formData.append('gallery_images', file);
            });

            // Remove deleted images
            imagesToRemove.forEach((url) => {
                formData.append('remove_gallery_images', url);
            });

            const url = editingId
                ? `${process.env.NEXT_PUBLIC_API_URL}/admin/events/${editingId}`
                : `${process.env.NEXT_PUBLIC_API_URL}/admin/events`;

            const method = editingId ? 'PUT' : 'POST';

            const res = await fetch(url, {
                method: method,
                body: formData,
            });

            if (res.ok) {
                setShowModal(false);
                resetForm();
                fetchGalleries();
            } else {
                const errorData = await res.json();
                alert(`Failed to ${editingId ? 'update' : 'create'} gallery: ${errorData.error || 'Unknown error'}`);
            }
        } catch (error) {
            console.error('Error creating gallery:', error);
            alert('An error occurred while creating the gallery');
        }
    };

    const resetForm = () => {
        setTitle('');
        setEventDate('');
        setContent('');
        setThumbnailFile(null);
        setCurrentThumbnail(null);
        setGalleryFiles([]);
        setEditingId(null);
        setExistingImages([]);
        setImagesToRemove([]);
        setShowModal(false);
    };

    const handleEdit = (item: Event) => {
        setEditingId(item.id);
        setTitle(item.title);
        setEventDate(item.date);
        setContent(item.content);
        setCurrentThumbnail(item.image_url || null);
        setExistingImages(item.event_image_urls || []);
        setImagesToRemove([]);
        setShowModal(true);
    };

    const removeExistingImage = (url: string) => {
        setImagesToRemove([...imagesToRemove, url]);
        setExistingImages(existingImages.filter(img => img !== url));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            setGalleryFiles(Array.from(e.target.files));
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-bold text-familyhub-orange">Manage Albums</h2>
                <button
                    onClick={() => {
                        resetForm();
                        setShowModal(true);
                    }}
                    className="bg-gray-900 hover:bg-black text-white px-6 py-2 rounded-lg flex items-center transition-colors"
                >
                    <i className="fas fa-plus mr-2"></i> New Album
                </button>
            </div>

            <div className="bg-white rounded-lg shadow overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Album Title</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {galleries.map((item) => (
                                <tr key={item.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.title}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.date}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <button
                                            onClick={() => handleEdit(item)}
                                            className="text-blue-600 hover:text-blue-900 mr-4"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleDelete(item.id)}
                                            className="text-red-600 hover:text-red-900"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {galleries.length === 0 && !loading && (
                                <tr>
                                    <td colSpan={3} className="px-6 py-4 text-center text-gray-500">No gallery albums found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
                    <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full p-6 md:p-8 m-4 max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-2xl font-bold text-gray-800">{editingId ? 'Edit Album' : 'Add New Album'}</h3>
                            <button onClick={resetForm} className="text-gray-500 hover:text-gray-700">
                                <i className="fas fa-times text-xl"></i>
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-gray-700 text-sm font-bold mb-2">Album Title</label>
                                <input
                                    type="text"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    className="w-full shadow appearance-none border rounded py-2 px-3 text-gray-700 leading-tight focus:border-familyhub-orange focus:outline-none"
                                    required
                                    placeholder="e.g. Summer Picnic 2024"
                                />
                            </div>

                            <div>
                                <label className="block text-gray-700 text-sm font-bold mb-2">Date</label>
                                <input
                                    type="date"
                                    value={eventDate}
                                    onChange={(e) => setEventDate(e.target.value)}
                                    className="w-full shadow appearance-none border rounded py-2 px-3 text-gray-700 leading-tight focus:border-familyhub-orange focus:outline-none"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-gray-700 text-sm font-bold mb-2">Description</label>
                                <textarea
                                    value={content}
                                    onChange={(e) => setContent(e.target.value)}
                                    className="w-full shadow appearance-none border rounded py-2 px-3 text-gray-700 leading-tight focus:border-familyhub-orange focus:outline-none h-24"
                                    required
                                    placeholder="Brief description of this album..."
                                ></textarea>
                            </div>

                            <div className="border-t pt-4 mt-4">
                                <label className="block text-gray-700 text-sm font-bold mb-2">Cover Image (Thumbnail)</label>
                                {currentThumbnail && (
                                    <div className="mb-2">
                                        <img src={currentThumbnail} alt="Current Thumbnail" className="h-32 object-cover rounded" />
                                        <p className="text-xs text-gray-500 mt-1">Current thumbnail. Upload a new one to replace it.</p>
                                    </div>
                                )}
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => {
                                        if (e.target.files && e.target.files[0]) {
                                            setThumbnailFile(e.target.files[0]);
                                        }
                                    }}
                                    className="w-full text-gray-700 border rounded py-2 px-3 focus:outline-none focus:border-familyhub-orange mb-1"
                                    required={!currentThumbnail}
                                />
                                <p className="text-xs text-gray-500">This image will show on the album card.</p>
                            </div>

                            <div className="border-t pt-4 mt-4">
                                <label className="block text-gray-700 text-sm font-bold mb-2">Album Media (Photos & Videos)</label>
                                <input
                                    type="file"
                                    accept="image/*,video/*"
                                    multiple
                                    onChange={handleFileChange}
                                    className="w-full text-gray-700 border rounded py-2 px-3 focus:outline-none focus:border-familyhub-orange mb-1"
                                />
                                <p className="text-xs text-gray-500">
                                    Select multiple photos or videos to add to this album. {galleryFiles.length > 0 && <span className="text-green-600 font-bold">({galleryFiles.length} new files selected)</span>}
                                </p>

                                {existingImages.length > 0 && (
                                    <div className="mt-4">
                                        <p className="text-sm font-bold text-gray-700 mb-2">Existing Media</p>
                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                                            {existingImages.map((url, idx) => {
                                                const isVideo = url.match(/\.(mp4|webm|ogg)$/i);
                                                return (
                                                    <div key={idx} className="relative group">
                                                        {isVideo ? (
                                                            <video src={url} className="w-full h-20 object-cover rounded" controls />
                                                        ) : (
                                                            <img src={url} alt="Gallery item" className="w-full h-20 object-cover rounded" />
                                                        )}
                                                        <button
                                                            type="button"
                                                            onClick={() => removeExistingImage(url)}
                                                            className="absolute top-0 right-0 bg-red-600 text-white rounded-full w-5 h-5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                                                        >
                                                            &times;
                                                        </button>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="flex justify-end pt-6">
                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded mr-2 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="bg-familyhub-orange hover:bg-orange-600 text-white font-bold py-2 px-4 rounded transition-colors"
                                >
                                    {editingId ? 'Update Album' : 'Create Album'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
