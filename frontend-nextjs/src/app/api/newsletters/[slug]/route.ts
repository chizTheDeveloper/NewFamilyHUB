import { NextResponse } from 'next/server';

export interface NewsletterDetail {
  id: string;
  slug: string;
  title: string;
  publication_date: string;
  contentHtml: string;
  category: string;
}

// Mock detailed newsletter content - in a real application, this would come from a database
const newsletterDetails: Record<string, NewsletterDetail> = {
  "august-2025-update": {
    id: "nl-aug-2025",
    slug: "august-2025-update",
    title: "August 2025 Community Update",
    publication_date: "2025-08-15T10:00:00Z",
    category: "Events",
    contentHtml: `
      <div class="newsletter-content">
        <h1>Recap: Family Fun Day!</h1>
        <p>Thank you to everyone who joined us for our amazing Family Fun Day on August 23rd! We had over 200 community members participate in activities, games, and delicious food.</p>
        
        <h2>Upcoming Events</h2>
        <p>Don't miss our upcoming FHUB Scholarship Information Session on September 15th. This online webinar will cover:</p>
        <ul>
          <li>Application processes and deadlines</li>
          <li>Eligibility criteria</li>
          <li>Tips for successful applications</li>
          <li>Q&A session with past scholarship recipients</li>
        </ul>
        
        <h2>Community Spotlight</h2>
        <p>This month we're highlighting the incredible work of our volunteer coordinators who made Family Fun Day possible. Their dedication to building community connections continues to inspire us all.</p>
        
        <h2>Resources for Families</h2>
        <p>New settlement resources are now available on our website, including guides for:</p>
        <ul>
          <li>Healthcare navigation in Canada</li>
          <li>Educational system overview</li>
          <li>Employment preparation workshops</li>
        </ul>
        
        <p>Stay connected with us for more updates and opportunities!</p>
      </div>
    `
  },
  "july-2025-newsletter": {
    id: "nl-jul-2025",
    slug: "july-2025-newsletter",
    title: "July 2025 Newsletter",
    publication_date: "2025-07-15T10:00:00Z",
    category: "Programs",
    contentHtml: `
      <div class="newsletter-content">
        <h1>Summer Programs Launch</h1>
        <p>We're excited to announce the launch of our summer programming designed specifically for immigrant families and youth.</p>
        
        <h2>New Programs This Summer</h2>
        <ul>
          <li><strong>Youth Leadership Academy</strong> - Empowering teens to become community leaders</li>
          <li><strong>Family Integration Workshops</strong> - Supporting families in their settlement journey</li>
          <li><strong>Career Mentorship Program</strong> - Connecting newcomers with industry professionals</li>
        </ul>
        
        <h2>Volunteer Spotlight</h2>
        <p>Meet Sarah Chen, our volunteer coordinator who has been instrumental in organizing community events. Her passion for helping newcomer families has made a tremendous impact on our community.</p>
        
        <h2>Upcoming Events</h2>
        <p>Mark your calendars for these exciting upcoming events:</p>
        <ul>
          <li>Family Fun Day - August 23rd</li>
          <li>Mini Writing Workshop - October 5th</li>
          <li>Career Development Workshop - January 10th</li>
        </ul>
      </div>
    `
  },
  "june-2025-announcements": {
    id: "nl-jun-2025",
    slug: "june-2025-announcements",
    title: "June 2025 Announcements",
    publication_date: "2025-06-15T10:00:00Z",
    category: "Announcements",
    contentHtml: `
      <div class="newsletter-content">
        <h1>Important Announcements</h1>
        
        <h2>New Partnership with Local Libraries</h2>
        <p>We're thrilled to announce our new partnership with the Toronto Public Library system to provide enhanced educational resources for immigrant families.</p>
        
        <h2>Scholarship Deadlines Approaching</h2>
        <p>Don't forget - applications for the FHUB Foundation Scholarship are due by August 31st. This scholarship supports post-secondary education for newcomer youth.</p>
        
        <h2>Career Development Workshop Highlights</h2>
        <p>Our recent career workshop was a huge success with over 50 participants learning about:</p>
        <ul>
          <li>Resume writing for the Canadian job market</li>
          <li>Interview preparation and networking</li>
          <li>Professional development opportunities</li>
        </ul>
        
        <h2>Community Feedback</h2>
        <p>We value your input! Please take a moment to complete our community survey to help us better serve your needs.</p>
      </div>
    `
  }
};

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const newsletter = newsletterDetails[slug];

    if (!newsletter) {
      return NextResponse.json(
        { error: 'Newsletter not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(newsletter);
  } catch (error) {
    console.error('Error fetching newsletter:', error);
    return NextResponse.json(
      { error: 'Failed to fetch newsletter' },
      { status: 500 }
    );
  }
}
