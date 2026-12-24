"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * Full-page architectural background combining a masked hairline grid,
 * theme-reactive aurora glows, a subtle drifting light sweep, and fine grain.
 */
export function PageBackground() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Architectural hairline grid */}
      <div
        className="absolute inset-0 opacity-[0.22] dark:opacity-[0.18]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 85% 70% at 50% 20%, #000 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 70% at 50% 20%, #000 35%, transparent 100%)",
        }}
      />

      {/* Primary theme-reactive aurora wash (top) */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { x: [0, 30, -20, 0], y: [0, -20, 15, 0], scale: [1, 1.08, 0.97, 1] }
        }
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-48 left-1/2 h-[540px] w-[780px] -translate-x-1/2 rounded-full bg-accent-blue/12 blur-[120px] dark:bg-accent-blue/15"
      />

      {/* Secondary accent wash (mid-right) */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { x: [0, -28, 18, 0], y: [0, 24, -18, 0], scale: [1, 1.06, 0.96, 1] }
        }
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[-10%] top-[35%] h-[460px] w-[460px] rounded-full bg-accent-violet/10 blur-[120px] dark:bg-accent-violet/12"
      />

      {/* Lower ambient glow (bottom-left) */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { x: [0, 24, -16, 0], y: [0, -18, 14, 0] }
        }
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-12%] left-[-8%] h-[420px] w-[480px] rounded-full bg-accent-blue/8 blur-[120px] dark:bg-accent-blue/10"
      />

      {/* Subtle tactile grain texture */}
      <div
        className="absolute inset-0 opacity-[0.025] mix-blend-overlay dark:opacity-[0.035]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}

