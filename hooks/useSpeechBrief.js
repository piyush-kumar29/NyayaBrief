"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * Custom hook wrapping the browser's Web Speech API (`speechSynthesis`)
 * with automatic cleanup and locale-aware Indian voice matching (`hi-IN` / `en-IN`).
 */
export function useSpeechBrief(resetDeps = []) {
  const [isSpeaking, setIsSpeaking] = useState(false);

  const stopSpeech = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, []);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      setIsSpeaking(false);
    });
    return () => {
      window.cancelAnimationFrame(raf);
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, resetDeps);

  const toggleSpeech = useCallback(
    (textToSpeak, language = "en") => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) {
        return;
      }

      if (isSpeaking) {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
        return;
      }

      if (!textToSpeak || !textToSpeak.trim()) return;

      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(textToSpeak);

      const targetBcp47 = language === "hi" ? "hi-IN" : "en-IN";
      const voices = window.speechSynthesis.getVoices();
      const matchedVoice =
        voices.find((v) => v.lang.toLowerCase() === targetBcp47.toLowerCase()) ||
        voices.find((v) =>
          v.lang.toLowerCase().startsWith(targetBcp47.slice(0, 2))
        );

      if (matchedVoice) {
        utterance.voice = matchedVoice;
      }
      utterance.lang = targetBcp47;
      utterance.rate = 0.98;

      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      setIsSpeaking(true);
      window.speechSynthesis.speak(utterance);
    },
    [isSpeaking]
  );

  return { isSpeaking, toggleSpeech, stopSpeech };
}
