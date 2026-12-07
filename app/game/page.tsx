import type { Metadata } from "next";
import { QuizGame } from "@/components/game/QuizGame";

export const metadata: Metadata = { title: "Ойын" };

export default function GamePage() {
  return <QuizGame />;
}
