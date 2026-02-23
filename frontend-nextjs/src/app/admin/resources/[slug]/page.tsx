import AdminResourceEditorClient from '@/components/AdminResourceEditor';

export async function generateStaticParams() {
    return [
        { slug: 'what-to-know' },
        { slug: 'scholarships' },
        { slug: 'tutoring' }
    ];
}

interface PageProps {
    params: Promise<{ slug: string }>;
}

export default async function AdminResourcePage({ params }: PageProps) {
    const { slug } = await params;

    return <AdminResourceEditorClient />;
}
