import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { lessons, lessonBySlug } from "@/data/lessons";
import { LessonPlayer } from "@/components/learning/LessonPlayer";

// All lessons are prerendered; blocking lets unknown slugs return a real 404.
export const instant = false;

export function generateStaticParams() {
  return [...lessons.map((l) => ({ lesson: l.slug })), { lesson: "review" }];
}

export async function generateMetadata({ params }: PageProps<"/learn/[lesson]">): Promise<Metadata> {
  const { lesson } = await params;
  return { title: lessonBySlug(lesson)?.title.kk ?? "Қайталау" };
}

export default async function LessonPage({ params }: PageProps<"/learn/[lesson]">) {
  const { lesson } = await params;
  if (lesson !== "review" && !lessonBySlug(lesson)) notFound();
  return <LessonPlayer slug={lesson} />;
}
