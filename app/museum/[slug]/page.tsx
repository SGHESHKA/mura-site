import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { artifacts, artifactBySlug } from "@/data/artifacts";
import { ArtifactDetail } from "@/components/museum/ArtifactDetail";

// All exhibits are prerendered; blocking lets unknown slugs return a real 404.
export const instant = false;

export function generateStaticParams() {
  return artifacts.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/museum/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = artifactBySlug(slug);
  return a ? { title: a.name.kk, description: a.summary.kk } : {};
}

export default async function ArtifactPage({ params }: PageProps<"/museum/[slug]">) {
  const { slug } = await params;
  if (!artifactBySlug(slug)) notFound();
  return <ArtifactDetail slug={slug} />;
}
