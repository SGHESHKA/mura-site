import type { Metadata } from "next";
import { Collection } from "@/components/museum/Collection";

export const metadata: Metadata = { title: "Мұражай" };

export default function MuseumPage() {
  return <Collection />;
}
