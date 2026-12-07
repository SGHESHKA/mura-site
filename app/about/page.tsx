import type { Metadata } from "next";
import { About } from "@/components/about/About";

export const metadata: Metadata = { title: "Жоба туралы" };

export default function Page() {
  return <About />;
}
