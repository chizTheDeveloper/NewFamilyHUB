'use client';

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import GalleryDetailWrapper from "@/components/GalleryDetailWrapper";

function GalleryDetailContent() {
    const searchParams = useSearchParams();
    const id = searchParams.get("id");

    if (!id) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold mb-4">No Gallery ID Provided</h2>
                </div>
            </div>
        );
    }

    return <GalleryDetailWrapper id={id} />;
}

export default function GalleryDetail() {
    return (
        <Suspense fallback={
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-familyhub-orange"></div>
            </div>
        }>
            <GalleryDetailContent />
        </Suspense>
    );
}
