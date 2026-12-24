"use client";

import { useCallback, useEffect, useState } from "react";
import type { SpeechMessage } from "@/types/portfolio";

interface UseSpeakingPortraitOptions {
  initialMessage: string;
  messages: SpeechMessage[];
}

/**
 * Manages interactive speech-bubble cycling and optional Web Speech API playback.
 * Modularized so pre-rendered audio/video lip-sync clips can plug in later.
 */
export function useSpeakingPortrait({
  initialMessage,
  messages,
}: UseSpeakingPortraitOptions) {
  // -1 represents the initial welcome message before the first click
  const [activeIndex, setActiveIndex] = useState<number>(-1);
  const [pulseKey, setPulseKey] = useState<number>(0);
  const [voiceEnabled, setVoiceEnabled] = useState<boolean>(true);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);

  const currentMessage =
    activeIndex === -1
      ? initialMessage
      : (messages[activeIndex]?.text ?? initialMessage);

  const stopSpeech = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, []);

  const speakText = useCallback(
    (text: string) => {
      if (
        !voiceEnabled ||
        typeof window === "undefined" ||
        !("speechSynthesis" in window)
      ) {
        return;
      }

      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1;
      utterance.pitch = 1;

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
    },
    [voiceEnabled]
  );

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const nextMessage = useCallback(() => {
    if (messages.length === 0) return;

    const nextIdx = (activeIndex + 1) % messages.length;
    const nextText = messages[nextIdx]?.text ?? initialMessage;

    setActiveIndex(nextIdx);
    setPulseKey((prev) => prev + 1);
    speakText(nextText);
  }, [activeIndex, initialMessage, messages, speakText]);

  const toggleVoice = useCallback(() => {
    setVoiceEnabled((prev) => {
      const next = !prev;
      if (!next) {
        stopSpeech();
      }
      return next;
    });
  }, [stopSpeech]);

  const resetMessage = useCallback(() => {
    stopSpeech();
    setActiveIndex(-1);
  }, [stopSpeech]);

  return {
    activeIndex,
    currentMessage,
    totalMessages: messages.length,
    pulseKey,
    voiceEnabled,
    isSpeaking,
    nextMessage,
    toggleVoice,
    resetMessage,
  };
}
