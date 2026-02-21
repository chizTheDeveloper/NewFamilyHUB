import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Scholarships in Canada | Family Hub Foundation",
  description: "Find comprehensive scholarship opportunities for Canadian students. Search through our directory of scholarships, bursaries, and awards for post-secondary education.",
  keywords: "scholarships, Canada, bursaries, awards, education, financial aid, students, OSAP, university, college",
  openGraph: {
    title: "Scholarships in Canada | Family Hub Foundation",
    description: "Find comprehensive scholarship opportunities for Canadian students. Search through our directory of scholarships, bursaries, and awards for post-secondary education.",
    type: "website",
  },
};

export default function ScholarshipsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
