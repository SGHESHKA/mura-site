import type { Metadata } from "next";
import { YurtExplorer } from "@/components/explore/YurtExplorer";

export const metadata: Metadata = { title: "Киіз үй ішінде" };

export default function YurtPage() {
  return <YurtExplorer />;
}
