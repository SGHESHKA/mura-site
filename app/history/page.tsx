import type { Metadata } from "next";
import { Timeline } from "@/components/history/Timeline";

export const metadata: Metadata = { title: "Тарих" };

export default function HistoryPage() {
  return <Timeline />;
}
