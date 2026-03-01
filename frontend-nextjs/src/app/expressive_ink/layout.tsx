import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Expressive Ink",
    description: "Explore creative writing and storytelling through our Expressive Ink program, designed to support mental health and emotional well-being of teenagers.",
};

export default function ExpressiveInkLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
