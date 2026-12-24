"use client";

import { useCallback, useEffect, useState } from "react";
import type { SpeechMessage } from "@/types/portfolio";

interface UseSpeakingPortraitOptions {
  initialMessage: string;
  messages: SpeechMessage[];
  instant?: boolean;
}

/**
 * Manages interactive About Me message cycling, typewriter auto-typing,
 * and portrait zoom state.
 */
export function useSpeakingPortrait({
  initialMessage,
  messages,
  instant = false,
}: UseSpeakingPortraitOptions) {
  // -1 represents the initial welcome message before the first click
  const [activeIndex, setActiveIndex] = useState<number>(-1);
  const [isZoomed, setIsZoomed] = useState<boolean>(false);
  const [typedCount, setTypedCount] = useState<number>(initialMessage.length);

  const currentMessage =
    activeIndex === -1
      ? initialMessage
      : (messages[activeIndex]?.text ?? initialMessage);

  useEffect(() => {
    if (instant || typedCount >= currentMessage.length) {
      return;
    }

    const timer = window.setInterval(() => {
      setTypedCount((prev) => {
        if (prev >= currentMessage.length) {
          window.clearInterval(timer);
          return prev;
        }
        return prev + 1;
      });
    }, 24);

    return () => window.clearInterval(timer);
  }, [currentMessage.length, instant, typedCount]);

  const displayedText = instant
    ? currentMessage
    : currentMessage.slice(0, typedCount);
  const isTyping = !instant && typedCount < currentMessage.length;

  const nextMessage = useCallback(() => {
    if (messages.length === 0) return;

    const nextIdx = (activeIndex + 1) % messages.length;
    const nextText = messages[nextIdx]?.text ?? initialMessage;

    setActiveIndex(nextIdx);
    setTypedCount(instant ? nextText.length : 0);
    setIsZoomed(true);
  }, [activeIndex, initialMessage, instant, messages]);

  const toggleZoom = useCallback(() => {
    setIsZoomed((prev) => !prev);
  }, []);

  const resetMessage = useCallback(() => {
    setActiveIndex(-1);
    setTypedCount(initialMessage.length);
    setIsZoomed(false);
  }, [initialMessage.length]);

  return {
    activeIndex,
    currentMessage,
    displayedText,
    isTyping,
    isZoomed,
    totalMessages: messages.length,
    nextMessage,
    toggleZoom,
    resetMessage,
  };
}
