import { NextResponse } from 'next/server';

export interface Event {
  id: string;
  title: string;
  date: string;
  endDate?: string;
  location: string;
  summary: string;
  posterUrl: string;
  registrationUrl: string;
}

export async function GET() {
  try {
    // Fetch events from the Flask backend
    let apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000/api';

    // Convert localhost to 127.0.0.1 for server-side fetch to avoid IPv6 issues
    if (apiUrl.includes('localhost')) {
      apiUrl = apiUrl.replace('localhost', '127.0.0.1');
    }

    console.log(`Fetching events from: ${apiUrl}/events`);

    const response = await fetch(`${apiUrl}/events`, {
      cache: 'no-store', // Ensure we get fresh data
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Backend responded with status: ${response.status}`);
    }

    const data = await response.json();
    const backendEvents = data.events || [];

    // Map Backend events to Frontend interface
    const mappedEvents: Event[] = backendEvents.map((e: any) => {
      // Construct a proper date string. Backend sends "YYYY-MM-DD".
      // Frontend often expects ISO string.
      // If event_time exists, combine it.
      let dateStr = e.event_date;
      if (e.event_time) {
        dateStr = `${e.event_date}T${e.event_time}`;
      }

      return {
        id: e.id.toString(),
        title: e.title,
        date: dateStr,
        // endDate: undefined, // Backend doesn't have this yet
        location: e.location || 'FamilyHUB Foundation',
        summary: e.content || '', // 'content' from backend is HTML, might need stripping if summary expects plain text, but React usually handles it or dangerouslySetInnerHTML
        posterUrl: e.image || '/assets/images/defaults/event-placeholder.jpg', // Fallback image
        registrationUrl: '/contact_us', // Placeholder action
      };
    });

    return NextResponse.json(mappedEvents);
  } catch (error: any) {
    console.error('Error fetching events:', error);
    if (error.cause) console.error('Cause:', error.cause);
    return NextResponse.json(
      { error: 'Failed to fetch events', details: error.message },
      { status: 500 }
    );
  }
}

