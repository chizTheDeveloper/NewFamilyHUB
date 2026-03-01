import { use } from "react";
import GalleryDetailWrapper from "@/components/GalleryDetailWrapper";

interface Props {
  params: Promise<{ id: string }>;
}

/**
 * When output: 'export' is used in next.config.ts, dynamic routes MUST export generateStaticParams.
 */
export async function generateStaticParams() {
  // We provide at least one dummy ID so the build process creates the folder structure
  return [{ id: '1' }];
}

export default function EventGalleryDetail({ params }: Props) {
  const { id } = use(params);

  return <GalleryDetailWrapper id={id} />;
}
