"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Download } from "lucide-react";
import Link from "next/link";
import { RoleRotator } from "@/components/sections/hero/role-rotator";
import { SpeakingPortrait } from "@/components/sections/hero/speaking-portrait";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/social-icons";
import { heroConfig, speechMessages } from "@/data/hero";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = (delay = 0) =>
    prefersReducedMotion
      ? {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { duration: 0.2, delay },
        }
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-border/60 py-16 sm:py-24 lg:py-28"
    >
      {/* Subtle dot-grid & ambient background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30 [background-image:radial-gradient(var(--border-strong)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_65%_65%_at_50%_40%,#000_40%,transparent_100%)]"
      />
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { x: [0, 18, 0], y: [0, -14, 0], scale: [1, 1.06, 1] }
        }
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-accent-blue/10 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { x: [0, -16, 0], y: [0, 14, 0], scale: [1, 1.08, 1] }
        }
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -bottom-24 left-0 h-[320px] w-[320px] rounded-full bg-accent-violet/8 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Introduction & Actions */}
        <div className="space-y-6 lg:col-span-7">
          <motion.div {...fadeUp(0)}>
            <Badge variant="accent">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-blue" />
              {siteConfig.currentRole}
            </Badge>
          </motion.div>

          <div className="space-y-3">
            <h1 className="flex flex-wrap gap-x-3 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              {siteConfig.name.split(" ").map((word, idx) => (
                <span key={word} className="inline-block overflow-hidden">
                  <motion.span
                    className="inline-block"
                    initial={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: "100%" }
                    }
                    animate={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 1, y: "0%" }
                    }
                    transition={{
                      duration: 0.45,
                      delay: 0.06 + idx * 0.07,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>
            <RoleRotator roles={heroConfig.roles} />
          </div>

          <motion.p
            {...fadeUp(0.16)}
            className="max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {heroConfig.summary}
          </motion.p>

          <motion.div
            {...fadeUp(0.24)}
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <Link
              href="#projects"
              className={cn(buttonVariants({ variant: "primary", size: "lg" }))}
            >
              View Projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <a
              href={siteConfig.resumePath}
              download
              className={cn(
                buttonVariants({ variant: "secondary", size: "lg" })
              )}
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </a>
          </motion.div>

          <motion.div
            {...fadeUp(0.32)}
            className="flex items-center gap-3 pt-2"
          >
            <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Connect
            </span>
            <span className="h-px w-6 bg-border" aria-hidden="true" />
            <a
              href={siteConfig.githubPlaceholder}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-9 items-center gap-2 rounded-lg border border-border bg-surface px-3 text-xs font-medium text-muted transition-colors hover:border-border-strong hover:text-foreground"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={siteConfig.linkedinPlaceholder}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-9 items-center gap-2 rounded-lg border border-border bg-surface px-3 text-xs font-medium text-muted transition-colors hover:border-border-strong hover:text-foreground"
            >
              <LinkedInIcon className="h-4 w-4" />
              LinkedIn
            </a>
          </motion.div>
        </div>

        {/* Right Column: Interactive Speaking Photograph */}
        <motion.div {...fadeUp(0.14)} className="lg:col-span-5">
          <SpeakingPortrait
            src={heroConfig.portraitSrc}
            alt={heroConfig.portraitAlt}
            initialMessage={heroConfig.initialMessage}
            messages={speechMessages}
          />
        </motion.div>
      </div>
    </section>
  );
}

