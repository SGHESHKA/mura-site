"use client";

import { useEffect, useState } from "react";

/**
 * Kazakh pronunciation through the browser's speech engine — only when the
 * device actually has a Kazakh voice. We never fake it with a Russian/Turkish voice.
 */
export function useKazakhVoice() {
  const [voice, setVoice] = useState<SpeechSynthesisVoice | null>(null);
  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const pick = () => setVoice(window.speechSynthesis.getVoices().find((v) => v.lang.toLowerCase().startsWith("kk")) ?? null);
    pick();
    window.speechSynthesis.addEventListener("voiceschanged", pick);
    return () => window.speechSynthesis.removeEventListener("voiceschanged", pick);
  }, []);
  const speak = voice
    ? (text: string) => {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.voice = voice;
        u.lang = voice.lang;
        u.rate = 0.85;
        window.speechSynthesis.speak(u);
      }
    : null;
  return speak;
}
