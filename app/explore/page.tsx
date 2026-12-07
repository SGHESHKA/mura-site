import type { Metadata } from "next";
import { ExploreIndex } from "@/components/explore/ExploreIndex";

export const metadata: Metadata = { title: "Саяхат" };

export default function ExplorePage() {
  return <ExploreIndex />;
}
