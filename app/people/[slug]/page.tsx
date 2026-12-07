import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { people, personBySlug } from "@/data/people";
import { PersonDetail } from "@/components/people/PersonDetail";

// All figures are prerendered; blocking lets unknown slugs return a real 404.
export const instant = false;

export function generateStaticParams() {
  return people.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/people/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = personBySlug(slug);
  return p ? { title: p.name.kk, description: p.summary.kk } : {};
}

export default async function PersonPage({ params }: PageProps<"/people/[slug]">) {
  const { slug } = await params;
  if (!personBySlug(slug)) notFound();
  return <PersonDetail slug={slug} />;
}
