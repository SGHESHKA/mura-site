import type { Metadata } from "next";
import { Workshop } from "@/components/workshop/Workshop";

export const metadata: Metadata = { title: "Шеберхана" };

export default function Page() {
  return <Workshop />;
}
