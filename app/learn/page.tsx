import type { Metadata } from "next";
import { LearnIndex } from "@/components/learning/LearnIndex";

export const metadata: Metadata = { title: "Қазақша үйрен" };

export default function LearnPage() {
  return <LearnIndex />;
}
