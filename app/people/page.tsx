import type { Metadata } from "next";
import { PeopleIndex } from "@/components/people/PeopleIndex";

export const metadata: Metadata = { title: "Тұлғалар" };

export default function PeoplePage() {
  return <PeopleIndex />;
}
