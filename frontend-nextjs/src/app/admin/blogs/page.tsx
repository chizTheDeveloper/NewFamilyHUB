'use client';

import { useState, useEffect } from 'react';

interface Blog {
    id: string; // Firestore uses string IDs in production
    title: string;
    content: string;
}

export default function AdminBlogs() {
    const [blogs, setBlogs] = useState<Blog[]>([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
    const [itemToDelete, setItemToDelete] = useState<string | null>(null);
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);

    const fetchBlogs = async () => {
        try {
            const res = await fetch('/api/admin/blogs');
            if (res.ok) {
                const data = await res.json();
                setBlogs(data);
            }
        } catch (error) {
            console.error('Failed to fetch blogs:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBlogs();
    }, []);

    const handleDelete = (id: string) => {
        setItemToDelete(id);
        setShowDeleteConfirm(true);
    };

    const confirmDelete = async () => {
        if (!itemToDelete) return;

        try {
            const res = await fetch(`/api/admin/blogs/${itemToDelete}`, {
                method: 'DELETE',
            });
            if (res.ok) {
                fetchBlogs();
            } else {
                const errData = await res.json().catch(() => ({}));
                alert(`Failed to delete blog: ${errData.error || res.statusText}`);
            }
        } catch (error) {
            console.error('Error deleting:', error);
            alert('An error occurred while deleting the blog');
        } finally {
            setShowDeleteConfirm(false);
            setItemToDelete(null);
        }
    };

    const resetForm = () => {
        setTitle('');
        setContent('');
        setImageFile(null);
        setEditingId(null);
        setShowModal(false);
    };

    const handleEdit = (blog: Blog) => {
        setEditingId(blog.id);
        setTitle(blog.title);
        setContent(blog.content);
        setShowModal(true);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (submitting) return;

        setSubmitting(true);
        try {
            const formData = new FormData();
            formData.append('title', title);
            formData.append('content', content);
            if (imageFile) {
                formData.append('image_file', imageFile);
            }

            const url = editingId
                ? `/api/admin/blogs/${editingId}`
                : '/api/admin/blogs';

            const method = editingId ? 'PUT' : 'POST';

            const res = await fetch(url, {
                method: method,
                body: formData,
            });

            if (res.ok) {
                resetForm();
                fetchBlogs();
            } else {
                const errData = await res.json().catch(() => ({}));
                alert(`Failed to ${editingId ? 'update' : 'create'} blog post: ${errData.error || 'Unknown error'}`);
            }
        } catch (error) {
            console.error('Error saving blog:', error);
            alert('An error occurred while saving the blog post');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-bold text-familyhub-orange">Manage Blog Posts</h2>
                <button
                    onClick={() => {
                        resetForm();
                        setShowModal(true);
                    }}
                    className="bg-gray-900 hover:bg-black text-white px-6 py-2 rounded-lg flex items-center transition-colors"
                >
                    <i className="fas fa-plus mr-2"></i> Add Post
                </button>
            </div>

            <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {blogs.map((blog) => (
                            <tr key={blog.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{blog.title}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                    <button onClick={() => handleEdit(blog)} className="text-blue-600 hover:text-blue-900 mr-4">
                                        Edit
                                    </button>
                                    <button onClick={() => handleDelete(blog.id)} className="text-red-600 hover:text-red-900">
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {blogs.length === 0 && !loading && (
                            <tr><td colSpan={2} className="px-6 py-4 text-center text-gray-500">No blog posts found.</td></tr>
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
                        <p className="text-gray-500 mb-6">Are you sure you want to delete this blog post? This action cannot be undone.</p>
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
                            <h3 className="text-2xl font-bold text-gray-800">{editingId ? 'Edit Blog Post' : 'Add Blog Post'}</h3>
                            <button onClick={resetForm} className="text-gray-500 hover:text-gray-700"><i className="fas fa-times text-xl"></i></button>
                        </div>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-gray-700 text-sm font-bold mb-2">Title</label>
                                <input className="w-full border rounded py-2 px-3 focus:outline-none focus:border-familyhub-orange" value={title} onChange={e => setTitle(e.target.value)} required />
                            </div>
                            <div>
                                <label className="block text-gray-700 text-sm font-bold mb-2">Content (HTML supported)</label>
                                <textarea className="w-full border rounded py-2 px-3 focus:outline-none focus:border-familyhub-orange h-32" value={content} onChange={e => setContent(e.target.value)} required></textarea>
                            </div>
                            <div>
                                <label className="block text-gray-700 text-sm font-bold mb-2">Featured Image</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    className="w-full border rounded py-2 px-3 focus:outline-none focus:border-familyhub-orange"
                                    onChange={e => {
                                        if (e.target.files && e.target.files[0]) setImageFile(e.target.files[0]);
                                    }}
                                />
                            </div>
                            <div className="flex justify-end pt-4">
                                <button type="button" onClick={resetForm} className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded mr-2 transition-colors">Cancel</button>
                                <button type="submit" disabled={submitting} className={`font-bold py-2 px-4 rounded transition-colors ${submitting ? 'bg-gray-400 cursor-not-allowed' : 'bg-familyhub-orange hover:bg-orange-600 text-white'}`}>
                                    {submitting ? 'Saving...' : (editingId ? 'Update' : 'Save')}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
