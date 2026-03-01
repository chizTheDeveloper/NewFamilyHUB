'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';

interface PageContent {
    page_name: string;
    title: string;
    content: string;
    attachments: Array<{ name: string, url: string }>;
}

export default function AdminResourceEditorClient() {
    const params = useParams();
    const router = useRouter();
    const slug = params.slug as string;

    const [pageData, setPageData] = useState<PageContent | null>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    // Form state
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    interface Scholarship {
        id: number;
        title: string;
        description: string;
        url: string;
        field: string;
        audience: string;
        scope: string;
    }

    const [currentAttachments, setCurrentAttachments] = useState<Array<{ name: string, url: string, description?: string }>>([]);
    const [scholarships, setScholarships] = useState<Scholarship[]>([]);
    const [removeAttachments, setRemoveAttachments] = useState<string[]>([]);
    const [newFiles, setNewFiles] = useState<FileList | null>(null);

    // Scholarship Form State
    const [editingScholarship, setEditingScholarship] = useState<Scholarship | null>(null);
    const [isAddingScholarship, setIsAddingScholarship] = useState(false);
    const [tempScholarship, setTempScholarship] = useState<Scholarship>({
        id: 0,
        title: '',
        description: '',
        url: '',
        field: 'all',
        audience: 'all',
        scope: 'canada-wide'
    });

    useEffect(() => {
        const fetchContent = async () => {
            try {
                const baseUrl = process.env.NEXT_PUBLIC_API_URL;
                const res = await fetch(`${baseUrl}/admin/pages/${slug}`);
                if (res.ok) {
                    const data = await res.json();
                    setPageData(data);
                    setTitle(data.title || '');
                    setContent(data.content || '');
                    setCurrentAttachments(data.attachments || []);
                    if (slug === 'scholarships') {
                        setScholarships(data.structured_data || []);
                    }
                } else {
                    alert('Failed to load page content');
                }
            } catch (error) {
                console.error('Error fetching page content:', error);
            } finally {
                setLoading(false);
            }
        };

        if (slug) {
            fetchContent();
        }
    }, [slug]);

    const handleAttachmentChange = (index: number, field: 'name' | 'description', value: string) => {
        const updated = [...currentAttachments];
        updated[index] = { ...updated[index], [field]: value };
        setCurrentAttachments(updated);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);

        try {
            const formData = new FormData();
            formData.append('title', title);
            formData.append('content', content);

            // Send updated metadata
            formData.append('attachments_data', JSON.stringify(currentAttachments));

            if (slug === 'scholarships') {
                formData.append('structured_data', JSON.stringify(scholarships));
            }

            if (newFiles) {
                for (let i = 0; i < newFiles.length; i++) {
                    formData.append('attachments', newFiles[i]);
                }
            }

            removeAttachments.forEach(url => {
                formData.append('remove_attachments', url);
            });

            const baseUrl = process.env.NEXT_PUBLIC_API_URL;
            const res = await fetch(`${baseUrl}/admin/pages/${slug}`, {
                method: 'POST',
                body: formData,
            });

            if (res.ok) {
                alert('Page updated successfully!');
                const updated = await res.json();
                setPageData(updated.page);
                setCurrentAttachments(updated.page.attachments || []);
                setNewFiles(null);
                setRemoveAttachments([]);
                // Reload to reflect changes clearly or just update state
                // router.refresh();
            } else {
                alert('Failed to update page');
            }
        } catch (error) {
            console.error('Error updating page:', error);
            alert('Error updating page');
        } finally {
            setSaving(false);
        }
    };

    const handleRemoveAttachment = (url: string) => {
        if (removeAttachments.includes(url)) {
            setRemoveAttachments(prev => prev.filter(u => u !== url));
        } else {
            setRemoveAttachments(prev => [...prev, url]);
        }
    };

    // Scholarship Handlers
    const handleAddScholarship = () => {
        const newId = scholarships.length > 0 ? Math.max(...scholarships.map(s => s.id)) + 1 : 1;
        setScholarships([...scholarships, { ...tempScholarship, id: newId }]);
        setTempScholarship({ id: 0, title: '', description: '', url: '', field: 'all', audience: 'all', scope: 'canada-wide' });
        setIsAddingScholarship(false);
    };

    const handleUpdateScholarship = () => {
        if (!editingScholarship) return;
        setScholarships(scholarships.map(s => s.id === editingScholarship.id ? editingScholarship : s));
        setEditingScholarship(null);
    };

    const handleDeleteScholarship = (id: number) => {
        if (confirm('Are you sure you want to delete this scholarship?')) {
            setScholarships(scholarships.filter(s => s.id !== id));
        }
    };

    if (loading) return <div className="p-8">Loading...</div>;

    const pageNameDisplay = slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

    return (
        <div className="max-w-4xl mx-auto">
            <div className="flex items-center mb-6">
                <Link href="/admin/resources" className="text-gray-500 hover:text-gray-700 mr-4">
                    <i className="fas fa-arrow-left"></i> Back
                </Link>
                <h2 className="text-3xl font-bold text-familyhub-orange">Edit: {pageNameDisplay}</h2>
            </div>

            <div className="bg-white rounded-lg shadow-md p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-gray-700 font-bold mb-2">Page Title</label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-familyhub-orange"
                        />
                    </div>

                    <div>
                        <label className="block text-gray-700 font-bold mb-2">Content (HTML allowed)</label>
                        <textarea
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-familyhub-orange h-64 font-mono text-sm"
                            placeholder="<p>Enter your content here...</p>"
                        ></textarea>
                        <p className="text-sm text-gray-500 mt-1">Basic HTML tags are supported for formatting.</p>
                    </div>

                    <div>
                        <label className="block text-gray-700 font-bold mb-2">Current Attachments</label>
                        {currentAttachments.length > 0 ? (
                            <ul className="space-y-4 mb-4">
                                {currentAttachments.map((file, idx) => (
                                    <li key={idx} className={`p-4 rounded border ${removeAttachments.includes(file.url) ? 'bg-red-50 border-red-200' : 'bg-gray-50 border-gray-200'}`}>
                                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-3 gap-2">
                                            <div className="flex items-center overflow-hidden w-full sm:w-auto">
                                                <i className="fas fa-paperclip text-gray-400 mr-3 flex-shrink-0"></i>
                                                <a href={file.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline truncate filename-max-w">
                                                    {file.url.split('/').pop()}
                                                </a>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() => handleRemoveAttachment(file.url)}
                                                className={`text-sm font-medium px-3 py-1 rounded transition-colors w-full sm:w-auto text-center ${removeAttachments.includes(file.url) ? 'text-red-700 bg-red-100 hover:bg-red-200' : 'text-gray-500 hover:text-red-600 border border-gray-200 sm:border-transparent'}`}
                                            >
                                                {removeAttachments.includes(file.url) ? 'Undo Remove' : 'Remove'}
                                            </button>
                                        </div>

                                        {!removeAttachments.includes(file.url) && (
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Display Title</label>
                                                    <input
                                                        type="text"
                                                        value={file.name}
                                                        onChange={(e) => handleAttachmentChange(idx, 'name', e.target.value)}
                                                        className="w-full px-3 py-2 border rounded text-sm focus:outline-none focus:border-familyhub-orange"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Description</label>
                                                    <input
                                                        type="text"
                                                        value={file.description || ''}
                                                        onChange={(e) => handleAttachmentChange(idx, 'description', e.target.value)}
                                                        className="w-full px-3 py-2 border rounded text-sm focus:outline-none focus:border-familyhub-orange"
                                                        placeholder="Optional description"
                                                    />
                                                </div>
                                            </div>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-gray-500 italic mb-4">No attachments uploaded.</p>
                        )}

                        <label className="block text-gray-700 font-bold mb-2">Upload New Files</label>
                        <input
                            type="file"
                            multiple
                            onChange={(e) => setNewFiles(e.target.files)}
                            className="w-full text-gray-700 border rounded py-2 px-3 focus:outline-none focus:border-familyhub-orange"
                        />
                    </div>

                    {/* Scholarship Management Section */}
                    {slug === 'scholarships' && (
                        <div className="border-t pt-8">
                            <h3 className="text-xl font-bold text-gray-800 mb-4">Manage Scholarships</h3>

                            <div className="mb-6">
                                <button
                                    type="button"
                                    onClick={() => setIsAddingScholarship(true)}
                                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
                                >
                                    <i className="fas fa-plus mr-2"></i> Add New Scholarship
                                </button>
                            </div>

                            {/* Add/Edit Form */}
                            {(isAddingScholarship || editingScholarship) && (
                                <div className="bg-gray-50 p-6 rounded-lg mb-6 border border-gray-200">
                                    <h4 className="font-bold mb-4">{isAddingScholarship ? 'Add Scholarship' : 'Edit Scholarship'}</h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="md:col-span-2">
                                            <label className="block text-sm font-bold mb-1">Title</label>
                                            <input
                                                type="text"
                                                className="w-full p-2 border rounded"
                                                value={isAddingScholarship ? tempScholarship.title : editingScholarship?.title}
                                                onChange={(e) => isAddingScholarship
                                                    ? setTempScholarship({ ...tempScholarship, title: e.target.value })
                                                    : setEditingScholarship(editingScholarship ? { ...editingScholarship, title: e.target.value } : null)
                                                }
                                            />
                                        </div>
                                        <div className="md:col-span-2">
                                            <label className="block text-sm font-bold mb-1">Description</label>
                                            <textarea
                                                className="w-full p-2 border rounded"
                                                rows={3}
                                                value={isAddingScholarship ? tempScholarship.description : editingScholarship?.description}
                                                onChange={(e) => isAddingScholarship
                                                    ? setTempScholarship({ ...tempScholarship, description: e.target.value })
                                                    : setEditingScholarship(editingScholarship ? { ...editingScholarship, description: e.target.value } : null)
                                                }
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold mb-1">URL</label>
                                            <input
                                                type="text"
                                                className="w-full p-2 border rounded"
                                                value={isAddingScholarship ? tempScholarship.url : editingScholarship?.url}
                                                onChange={(e) => isAddingScholarship
                                                    ? setTempScholarship({ ...tempScholarship, url: e.target.value })
                                                    : setEditingScholarship(editingScholarship ? { ...editingScholarship, url: e.target.value } : null)
                                                }
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold mb-1">Field</label>
                                            <select
                                                className="w-full p-2 border rounded"
                                                value={isAddingScholarship ? tempScholarship.field : editingScholarship?.field}
                                                onChange={(e) => isAddingScholarship
                                                    ? setTempScholarship({ ...tempScholarship, field: e.target.value })
                                                    : setEditingScholarship(editingScholarship ? { ...editingScholarship, field: e.target.value } : null)
                                                }
                                            >
                                                <option value="all">All Fields</option>
                                                <option value="stem">STEM</option>
                                                <option value="business">Business & Finance</option>
                                                <option value="arts">Arts & Humanities</option>
                                                <option value="nursing">Nursing</option>
                                                <option value="public-service">Public Service</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold mb-1">Audience</label>
                                            <select
                                                className="w-full p-2 border rounded"
                                                value={isAddingScholarship ? tempScholarship.audience : editingScholarship?.audience}
                                                onChange={(e) => isAddingScholarship
                                                    ? setTempScholarship({ ...tempScholarship, audience: e.target.value })
                                                    : setEditingScholarship(editingScholarship ? { ...editingScholarship, audience: e.target.value } : null)
                                                }
                                            >
                                                <option value="all">All Audiences</option>
                                                <option value="indigenous">Indigenous</option>
                                                <option value="women">Women</option>
                                                <option value="black">Black Students</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold mb-1">Scope</label>
                                            <select
                                                className="w-full p-2 border rounded"
                                                value={isAddingScholarship ? tempScholarship.scope : editingScholarship?.scope}
                                                onChange={(e) => isAddingScholarship
                                                    ? setTempScholarship({ ...tempScholarship, scope: e.target.value })
                                                    : setEditingScholarship(editingScholarship ? { ...editingScholarship, scope: e.target.value } : null)
                                                }
                                            >
                                                <option value="all">All Scopes</option>
                                                <option value="canada-wide">Canada-Wide</option>
                                                <option value="ontario">Ontario</option>
                                                <option value="ottawa">Ottawa</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="mt-4 flex gap-2">
                                        <button
                                            type="button"
                                            onClick={isAddingScholarship ? handleAddScholarship : handleUpdateScholarship}
                                            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                                        >
                                            {isAddingScholarship ? 'Add Item' : 'Update Item'}
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => { setIsAddingScholarship(false); setEditingScholarship(null); }}
                                            className="bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </div>
                            )}

                            <div className="space-y-4">
                                {scholarships.map((s) => (
                                    <div key={s.id} className="bg-white border rounded p-4 flex flex-col md:flex-row justify-between items-start gap-4">
                                        <div className="flex-1">
                                            <h4 className="font-bold text-lg">{s.title}</h4>
                                            <p className="text-sm text-gray-600 mb-2">{s.description}</p>
                                            <div className="flex flex-wrap gap-2 text-xs text-gray-500">
                                                <span className="bg-gray-100 px-2 py-1 rounded">Field: {s.field}</span>
                                                <span className="bg-gray-100 px-2 py-1 rounded">Audience: {s.audience}</span>
                                                <span className="bg-gray-100 px-2 py-1 rounded">Scope: {s.scope}</span>
                                            </div>
                                        </div>
                                        <div className="flex gap-2 w-full md:w-auto justify-end">
                                            <button
                                                type="button"
                                                onClick={() => setEditingScholarship(s)}
                                                className="text-blue-600 hover:text-blue-800 p-2"
                                            >
                                                <i className="fas fa-edit"></i>
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => handleDeleteScholarship(s.id)}
                                                className="text-red-600 hover:text-red-800 p-2"
                                            >
                                                <i className="fas fa-trash"></i>
                                            </button>
                                        </div>
                                    </div>
                                ))}
                                {scholarships.length === 0 && <p className="text-gray-500 italic">No scholarships found.</p>}
                            </div>
                        </div>
                    )}


                    <div className="flex justify-end pt-4">
                        <button
                            type="submit"
                            disabled={saving}
                            className={`bg-familyhub-orange text-white font-bold py-3 px-8 rounded-lg transition-colors ${saving ? 'opacity-50 cursor-not-allowed' : 'hover:bg-orange-600'}`}
                        >
                            {saving ? 'Saving...' : 'Save Changes'}
                        </button>
                    </div>
                </form>
            </div >
        </div >
    );
}
