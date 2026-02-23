import React from 'react';
import FocusGroupForm from '@/components/FocusGroupForm';
import { apiService } from '@/lib/api';

export const metadata = {
  title: 'Focus Groups | FamilyHUB',
  description: 'Register for our focus groups.',
};



export default async function FocusGroupPage() {
  let groups: any[] = [];
  try {
    groups = await apiService.getFocusGroups();
  } catch (error) {
    console.error('Failed to fetch focus groups:', error);
    // Use an empty array or some default groups as fallback
    groups = [];
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <main className="flex-grow">
        <div className="bg-familyhub-orange text-white py-12 text-center">
          <h1 className="text-3xl font-bold">Focus Groups</h1>
          <p className="mt-2 text-white/90">Register for any one of our focus groups and select your preferred times.</p>
        </div>

        <div className="container mx-auto px-4 py-12 max-w-3xl">
          <FocusGroupForm initialGroups={groups} />
        </div>
      </main>
    </div>
  );
}
