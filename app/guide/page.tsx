import type { Metadata } from "next";
import { Guide } from "@/components/guide/Guide";

export const metadata: Metadata = { title: "AI Жолсерік" };

export default function Page() {
  return <Guide />;
}
