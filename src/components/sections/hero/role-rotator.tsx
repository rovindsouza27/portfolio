"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

interface RoleRotatorProps {
  roles: readonly string[];
  intervalMs?: number;
}

export function RoleRotator({
  roles,
  intervalMs = 3500,
}: RoleRotatorProps) {
  const [index, setIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (roles.length <= 1 || prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [roles.length, intervalMs, prefersReducedMotion]);

  const currentRole = roles[index] ?? roles[0];

  return (
    <div className="relative h-8 overflow-hidden sm:h-9" aria-live="polite">
      <AnimatePresence mode="wait">
        <motion.p
          key={currentRole}
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
          animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="text-lg font-medium text-accent-blue sm:text-xl"
        >
          {currentRole}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

