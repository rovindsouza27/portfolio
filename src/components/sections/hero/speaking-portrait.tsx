"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Camera, MessageSquareText, Volume2, VolumeX } from "lucide-react";
import Image from "next/image";
import { useState, type ReactNode } from "react";
import { useSpeakingPortrait } from "@/hooks/use-speaking-portrait";
import { cn } from "@/lib/utils";
import type { SpeechMessage } from "@/types/portfolio";

interface SpeakingPortraitProps {
  src: string;
  alt: string;
  initialMessage: string;
  messages: SpeechMessage[];
  /**
   * Optional slot for future synchronized video/audio talking-photo playback.
   */
  mediaSlot?: ReactNode;
}

const WAVE_BARS = [0.45, 0.9, 0.65, 1, 0.55];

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
    totalMessages,
    pulseKey,
    voiceEnabled,
    isSpeaking,
    nextMessage,
    toggleVoice,
  } = useSpeakingPortrait({ initialMessage, messages });

  const stepLabel =
    activeIndex === -1
      ? "Click photo to hear Rovin"
      : `Message ${activeIndex + 1} of ${totalMessages} · Click for next`;

  return (
    <div className="relative mx-auto flex w-full max-w-[340px] flex-col items-center">
      {/* Animated Speech Bubble */}
      <div
        aria-live="polite"
        className="relative z-10 mb-4 flex min-h-[76px] w-full items-end justify-center"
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
            transition={{ duration: 0.24, ease: "easeOut" }}
            className="relative w-full rounded-2xl border border-border-strong bg-surface-elevated/95 px-4 py-3 text-sm leading-relaxed text-foreground shadow-lg backdrop-blur-sm"
          >
            <div className="flex items-start gap-2.5">
              <MessageSquareText
                className="mt-0.5 h-4 w-4 shrink-0 text-accent-blue"
                aria-hidden="true"
              />
              <p className="font-normal">{currentMessage}</p>
            </div>
            {/* Speech bubble pointer */}
            <span
              aria-hidden="true"
              className="absolute -bottom-2 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rotate-45 border-b border-r border-border-strong bg-surface-elevated/95"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Interactive Photograph Frame */}
      <div className="relative w-full max-w-[300px]">
        <motion.button
          type="button"
          onClick={nextMessage}
          aria-label={`Interactive portrait of Rovin. Current message: ${currentMessage}. Click to hear the next message.`}
          whileHover={prefersReducedMotion ? undefined : { y: -3 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className={cn(
            "group relative aspect-[4/5] w-full cursor-pointer overflow-hidden rounded-2xl border bg-surface p-2 text-left shadow-xl transition-colors",
            isSpeaking
              ? "border-accent-blue ring-2 ring-accent-blue/30"
              : "border-border-strong hover:border-accent-blue/60"
          )}
        >
          {/* Subtle click-feedback pulse ring */}
          {!prefersReducedMotion && pulseKey > 0 ? (
            <motion.span
              key={pulseKey}
              aria-hidden="true"
              initial={{ opacity: 0.45, scale: 0.96 }}
              animate={{ opacity: 0, scale: 1.04 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="pointer-events-none absolute inset-0 rounded-2xl border-2 border-accent-blue"
            />
          ) : null}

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
                className={cn(
                  "object-cover object-top transition-transform duration-500 ease-out",
                  "group-hover:scale-[1.03]"
                )}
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

            {/* Subtle bottom gradient for legibility */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-background/85 via-background/25 to-transparent"
            />

            {/* Interactive hint + speaking waveform */}
            <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-lg border border-border/80 bg-background/85 px-3 py-1.5 backdrop-blur-md">
              <span className="flex items-center gap-2 text-[11px] font-medium text-muted">
                {isSpeaking ? (
                  <span
                    aria-hidden="true"
                    className="flex h-3 items-end gap-0.5"
                  >
                    {WAVE_BARS.map((height, idx) => (
                      <motion.span
                        key={idx}
                        animate={
                          prefersReducedMotion
                            ? undefined
                            : { scaleY: [0.35, height, 0.35] }
                        }
                        transition={{
                          duration: 0.55,
                          repeat: Infinity,
                          delay: idx * 0.09,
                          ease: "easeInOut",
                        }}
                        className="h-3 w-0.5 origin-bottom rounded-full bg-accent-blue"
                      />
                    ))}
                  </span>
                ) : (
                  <span className="h-1.5 w-1.5 rounded-full bg-accent-blue" />
                )}
                {isSpeaking ? "Speaking..." : stepLabel}
              </span>
            </div>
          </div>
        </motion.button>

        {/* Voice Mute/Unmute Toggle */}
        <button
          type="button"
          onClick={toggleVoice}
          aria-label={voiceEnabled ? "Mute voice playback" : "Enable voice playback"}
          title={voiceEnabled ? "Voice on (click to mute)" : "Voice muted (click to enable)"}
          className="absolute right-4 top-4 z-10 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border/80 bg-background/80 text-muted backdrop-blur-md transition-colors hover:border-border-strong hover:text-foreground"
        >
          {voiceEnabled ? (
            <Volume2 className="h-3.5 w-3.5 text-accent-blue" aria-hidden="true" />
          ) : (
            <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  );
}
