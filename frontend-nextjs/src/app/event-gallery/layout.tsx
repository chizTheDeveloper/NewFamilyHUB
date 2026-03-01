import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Event Gallery",
    description: "Browse photos from The FamilyHUB Foundation's events and see our community in action.",
};

export default function EventGalleryLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
