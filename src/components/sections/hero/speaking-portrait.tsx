"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Camera,
  MessageSquareText,
  X,
  ZoomIn,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { useSpeakingPortrait } from "@/hooks/use-speaking-portrait";
import type { SpeechMessage } from "@/types/portfolio";

interface SpeakingPortraitProps {
  src: string;
  alt: string;
  initialMessage: string;
  messages: SpeechMessage[];
  mediaSlot?: ReactNode;
}

export function SpeakingPortrait({
  src,
  alt,
  initialMessage,
  messages,
  mediaSlot,
}: SpeakingPortraitProps) {
  const prefersReducedMotion = useReducedMotion();
  const [imageError, setImageError] = useState(false);

  const {
    activeIndex,
    currentMessage,
    displayedText,
    isTyping,
    isZoomed,
    totalMessages,
    nextMessage,
    toggleZoom,
    resetMessage,
  } = useSpeakingPortrait({
    initialMessage,
    messages,
    instant: Boolean(prefersReducedMotion),
  });

  useEffect(() => {
    if (!isZoomed) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        resetMessage();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isZoomed, resetMessage]);

  const stepLabel =
    activeIndex === -1
      ? "About Me · Click to expand"
      : `About Me (${activeIndex + 1}/${totalMessages})`;

  return (
    <>
      <div className="relative mx-auto flex w-full max-w-[340px] flex-col items-center">
        {/* Auto-typing Speech Bubble */}
        <div
          aria-live="polite"
          className="relative z-10 mb-4 flex min-h-[82px] w-full items-end justify-center"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 8, scale: 0.97 }
              }
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, y: 0, scale: 1 }
              }
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -6, scale: 0.98 }
              }
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="relative w-full rounded-2xl border border-border-strong bg-surface-elevated/95 px-4 py-3 text-sm leading-relaxed text-foreground shadow-lg backdrop-blur-sm"
            >
              <div className="flex items-start gap-2.5">
                <MessageSquareText
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent-blue"
                  aria-hidden="true"
                />
                <p className="font-normal">
                  {displayedText}
                  {isTyping ? (
                    <span
                      aria-hidden="true"
                      className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-accent-blue align-middle"
                    />
                  ) : null}
                </p>
              </div>
              <span
                aria-hidden="true"
                className="absolute -bottom-2 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rotate-45 border-b border-r border-border-strong bg-surface-elevated/95"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Hero Portrait Card */}
        <div className="relative w-full max-w-[300px]">
          <motion.button
            type="button"
            onClick={nextMessage}
            aria-label={`Open full-screen About Me portrait. Current message: ${currentMessage}`}
            whileHover={prefersReducedMotion ? undefined : { y: -3 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="group relative aspect-[4/5] w-full cursor-pointer overflow-hidden rounded-2xl border border-border-strong bg-surface p-2 text-left shadow-xl transition-colors hover:border-accent-blue/60"
          >
            <div className="relative h-full w-full overflow-hidden rounded-xl bg-surface-elevated">
              {mediaSlot ? (
                mediaSlot
              ) : !imageError ? (
                <Image
                  src={src}
                  alt={alt}
                  fill
                  priority
                  sizes="(max-width: 768px) 280px, 300px"
                  onError={() => setImageError(true)}
                  className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-surface text-accent-blue">
                    <Camera className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-foreground">
                      Your Portrait Here
                    </p>
                    <p className="font-mono text-[11px] leading-relaxed text-muted">
                      Place your photo at{" "}
                      <span className="text-foreground">public{src}</span>
                    </p>
                  </div>
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-background/85 via-background/25 to-transparent"
              />

              <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-lg border border-border/80 bg-background/85 px-3 py-1.5 backdrop-blur-md">
                <span className="flex items-center gap-2 text-[11px] font-medium text-muted">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent-blue" />
                  {stepLabel}
                </span>
                <ZoomIn className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
              </div>
            </div>
          </motion.button>
        </div>
      </div>

      {/* Full-Screen Zoomed About Me Overlay */}
      <AnimatePresence>
        {isZoomed ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="About Me — Expanded Portrait"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={resetMessage}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-8"
          >
            <button
              type="button"
              onClick={resetMessage}
              aria-label="Close expanded portrait"
              className="fixed right-4 top-4 z-50 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border-strong bg-surface text-foreground shadow-lg transition-colors hover:border-accent-blue hover:text-accent-blue sm:right-6 sm:top-6"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.92 }
              }
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, scale: 1 }
              }
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.95 }
              }
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="grid w-full max-w-5xl items-center gap-6 rounded-2xl border border-border-strong bg-surface/95 p-4 shadow-2xl sm:p-6 lg:grid-cols-12 lg:gap-8"
            >
              {/* Full-Height Zoomed Portrait */}
              <div className="relative mx-auto aspect-[4/5] w-full max-w-[440px] overflow-hidden rounded-xl border border-border bg-surface-elevated lg:col-span-6 lg:max-h-[78vh]">
                {!imageError ? (
                  <Image
                    src={src}
                    alt={alt}
                    fill
                    sizes="(max-width: 1024px) 90vw, 440px"
                    className="object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center p-8 text-center">
                    <p className="font-mono text-xs text-muted">
                      Add portrait at public{src}
                    </p>
                  </div>
                )}
              </div>

              {/* Auto-Typing About Me Panel */}
              <div className="flex flex-col justify-between space-y-6 p-2 lg:col-span-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs uppercase tracking-widest text-accent-blue">
                      About Me
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">
                      {activeIndex >= 0
                        ? `${activeIndex + 1} / ${totalMessages}`
                        : `0 / ${totalMessages}`}
                    </span>
                  </div>

                  <div
                    aria-live="polite"
                    className="min-h-[120px] rounded-xl border border-border bg-background/70 p-5 text-base leading-relaxed text-foreground sm:text-lg"
                  >
                    <p>
                      {displayedText}
                      {isTyping ? (
                        <span
                          aria-hidden="true"
                          className="ml-0.5 inline-block h-5 w-0.5 animate-pulse bg-accent-blue align-middle"
                        />
                      ) : null}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Button
                    variant="primary"
                    size="md"
                    onClick={nextMessage}
                  >
                    Next About Me
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                  <Button
                    variant="secondary"
                    size="md"
                    onClick={toggleZoom}
                  >
                    Close
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
