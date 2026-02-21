'use client';

import React, { useState, useEffect } from 'react';
import { clientApiService, type FocusGroup } from '@/lib/api';
import { useRouter } from 'next/navigation';

interface FocusGroupFormProps {
    initialGroups: FocusGroup[];
}

export default function FocusGroupForm({ initialGroups }: FocusGroupFormProps) {
    const [groups] = useState<FocusGroup[]>(initialGroups);
    const [selectedGroupId, setSelectedGroupId] = useState<number | null>(null);
    const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('');
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    // Parse all times into a weekly schedule
    const schedule: Record<string, { time: string, group: FocusGroup, fullString: string }[]> = {
        'Monday': [],
        'Tuesday': [],
        'Wednesday': [],
        'Thursday': [],
        'Friday': [],
        'Saturday': []
    };

    groups.forEach(group => {
        if (Array.isArray(group.available_times)) {
            group.available_times.forEach((timeStr: string) => {
                const parts = timeStr.trim().split(' ');
                const day = parts[0];
                const time = parts.slice(1).join(' ');

                if (schedule[day]) {
                    schedule[day].push({
                        time,
                        group,
                        fullString: timeStr
                    });
                }
            });
        }
    });

    const handleGroupChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const newGroupId = Number(e.target.value);
        setSelectedGroupId(newGroupId);
        setSelectedTimeSlot(''); // Reset time when manually changing group
    };

    const handleTimeSelect = (fullString: string, groupId: number) => {
        setSelectedTimeSlot(fullString);
        setSelectedGroupId(groupId);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        if (!selectedGroupId || !selectedTimeSlot) {
            setError('Please select a preferred time slot.');
            setLoading(false);
            return;
        }

        try {
            await clientApiService.submitFocusGroupForm({
                first_name: formData.firstName,
                last_name: formData.lastName,
                email: formData.email,
                phone: formData.phone,
                focus_group_id: selectedGroupId,
                selected_time: selectedTimeSlot,
            });
            setSuccess(true);
            setFormData({ firstName: '', lastName: '', email: '', phone: '' });
            setSelectedGroupId(null);
            setSelectedTimeSlot('');
        } catch (err) {
            setError('Failed to submit registration. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white p-8 rounded-lg shadow-lg">
            {!success ? (
                <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="space-y-4">
                        <h2 className="text-xl font-bold text-center text-gray-800">Focus Groups</h2>
                        <p className="text-center text-gray-600">Register for any one of our focus groups and select your preferred times.</p>
                    </div>

                    {/* Group Selection (Optional/Auto-updated) */}
                    <div>
                        <label className="block text-gray-700 font-bold mb-2">Groups</label>
                        <select
                            className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:border-familyhub-orange"
                            onChange={handleGroupChange}
                            value={selectedGroupId || ''}
                        >
                            <option value="">Select a Group</option>
                            {groups.map(group => (
                                <option key={group.id} value={group.id}>
                                    {group.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Weekly Schedule Grid */}
                    <div>
                        <label className="block text-gray-700 font-bold mb-4">Preferred Time(s)</label>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {Object.entries(schedule).map(([day, slots]) => {
                                const filteredSlots = selectedGroupId
                                    ? slots.filter(slot => slot.group.id === selectedGroupId)
                                    : slots;

                                return (
                                    <div key={day} className="border rounded-lg overflow-hidden flex flex-col h-full">
                                        <div className="bg-gray-50 px-4 py-3 border-b font-bold text-gray-800">
                                            {day}
                                        </div>
                                        <div className="p-4 space-y-4 flex-grow">
                                            {filteredSlots.length > 0 ? (
                                                filteredSlots.map((slot, idx) => (
                                                    <label
                                                        key={idx}
                                                        className={`
                            block border rounded p-3 cursor-pointer transition-all
                            ${selectedTimeSlot === slot.fullString
                                                                ? 'border-familyhub-orange bg-orange-50 ring-1 ring-familyhub-orange'
                                                                : 'border-gray-200 hover:border-gray-300'
                                                            }
                          `}
                                                    >
                                                        <div className="flex items-start">
                                                            <div className="flex-grow">
                                                                <div className="text-sm font-semibold text-gray-800 mb-1">
                                                                    {slot.time}
                                                                </div>
                                                                <div className="text-xs text-gray-500">
                                                                    {slot.group.name}
                                                                </div>
                                                            </div>
                                                            <input
                                                                type="radio"
                                                                name="timeSlot"
                                                                value={slot.fullString}
                                                                checked={selectedTimeSlot === slot.fullString}
                                                                onChange={() => handleTimeSelect(slot.fullString, slot.group.id)}
                                                                className="mt-1 text-familyhub-orange focus:ring-familyhub-orange ml-2"
                                                            />
                                                        </div>
                                                    </label>
                                                ))
                                            ) : (
                                                <div className="text-sm text-gray-400 italic py-2">No sessions</div>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Personal Info */}
                    <div className="space-y-4 pt-6 border-t">
                        <div>
                            <label className="block text-gray-700 text-sm font-bold mb-1">Email</label>
                            <input
                                type="email"
                                required
                                className="w-full border rounded px-3 py-2"
                                value={formData.email}
                                onChange={e => setFormData({ ...formData, email: e.target.value })}
                                placeholder="you@example.com"
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-gray-700 text-sm font-bold mb-1">First Name</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full border rounded px-3 py-2"
                                    value={formData.firstName}
                                    onChange={e => setFormData({ ...formData, firstName: e.target.value })}
                                    placeholder="John"
                                />
                            </div>
                            <div>
                                <label className="block text-gray-700 text-sm font-bold mb-1">Last Name</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full border rounded px-3 py-2"
                                    value={formData.lastName}
                                    onChange={e => setFormData({ ...formData, lastName: e.target.value })}
                                    placeholder="Doe"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-gray-700 text-sm font-bold mb-1">Phone</label>
                            <input
                                type="tel"
                                className="w-full border rounded px-3 py-2"
                                value={formData.phone}
                                onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                placeholder="(123) 456-7890"
                            />
                        </div>
                    </div>

                    {error && <p className="text-red-500 text-sm">{error}</p>}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-familyhub-orange text-white font-bold py-3 rounded-lg hover:bg-opacity-90 transition-all disabled:opacity-50"
                    >
                        {loading ? 'Submitting...' : 'Submit'}
                    </button>
                </form>
            ) : (
                <div className="text-center py-12">
                    <div className="text-green-500 text-5xl mb-4">
                        <i className="fas fa-check-circle"></i>
                    </div>
                    <h2 className="text-2xl font-bold mb-2">Registration Successful!</h2>
                    <p className="text-gray-600 mb-6">Thank you for signing up. We will contact you soon.</p>
                    <button
                        onClick={() => setSuccess(false)}
                        className="text-familyhub-orange font-bold hover:underline"
                    >
                        Register another person
                    </button>
                </div>
            )}
        </div>
    );
}
