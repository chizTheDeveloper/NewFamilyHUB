import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Upcoming Events | Family Hub Foundation",
  description: "Stay updated with The FamilyHUB Foundation's upcoming events and programs for immigrant families. Join us for exciting events and activities.",
  keywords: "upcoming events, family events, immigrant families, community events, Canada, Family Hub Foundation",
  openGraph: {
    title: "Upcoming Events | Family Hub Foundation",
    description: "Stay updated with The FamilyHUB Foundation's upcoming events and programs for immigrant families. Join us for exciting events and activities.",
    type: "website",
  },
};

export default function UpcomingEventsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
