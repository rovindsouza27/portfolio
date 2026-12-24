"use client";

import { motion, useReducedMotion } from "motion/react";
import { BarChart3, Car, CheckCircle2, Layers, ShoppingBag } from "lucide-react";

interface ProjectPreviewProps {
  projectId: string;
}

/**
 * Animated UI preview illustration for projects without a static screenshot.
 */
export function ProjectPreview({ projectId }: ProjectPreviewProps) {
  const prefersReducedMotion = useReducedMotion();

  if (projectId === "souza-furniture-mart") {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-surface via-surface-elevated to-background p-5">
        <div className="grid w-full max-w-[300px] grid-cols-2 gap-2.5">
          {[
            { name: "Oak Sofa", tag: "In Stock" },
            { name: "Dining Set", tag: "Featured" },
          ].map((item, idx) => (
            <motion.div
              key={item.name}
              animate={
                prefersReducedMotion
                  ? undefined
                  : { y: [0, idx === 0 ? -4 : 4, 0] }
              }
              transition={{
                duration: 3.6,
                repeat: Infinity,
                ease: "easeInOut",
                delay: idx * 0.4,
              }}
              className="rounded-xl border border-border bg-surface/90 p-3 shadow-sm"
            >
              <div className="mb-2 flex h-10 items-center justify-center rounded-lg bg-accent-blue/10 text-accent-blue">
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              </div>
              <p className="text-xs font-medium text-foreground">{item.name}</p>
              <p className="font-mono text-[10px] text-muted">{item.tag}</p>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  if (projectId === "car-rental-management-system") {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-surface via-surface-elevated to-background p-5">
        <div className="w-full max-w-[300px] space-y-2.5">
          <motion.div
            animate={prefersReducedMotion ? undefined : { x: [0, 6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="flex items-center justify-between rounded-xl border border-border bg-surface/90 px-3.5 py-2.5 shadow-sm"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-violet/15 text-accent-violet">
                <Car className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-medium text-foreground">
                  Fleet Booking
                </p>
                <p className="font-mono text-[10px] text-muted">
                  Availability Sync
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-400">
              <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
              Active
            </span>
          </motion.div>

          <div className="h-2 w-full overflow-hidden rounded-full bg-border/60">
            <motion.div
              animate={
                prefersReducedMotion
                  ? undefined
                  : { x: ["-30%", "110%"] }
              }
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
              className="h-full w-1/3 rounded-full bg-gradient-to-r from-accent-blue to-accent-violet"
            />
          </div>
        </div>
      </div>
    );
  }

  if (projectId === "enterprise-erp-crm") {
    const bars = [45, 72, 58, 90, 66];
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-surface via-surface-elevated to-background p-5">
        <div className="w-full max-w-[300px] rounded-xl border border-border bg-surface/90 p-3.5 shadow-sm">
          <div className="mb-3 flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-xs font-medium text-foreground">
              <BarChart3 className="h-3.5 w-3.5 text-accent-blue" aria-hidden="true" />
              CRM Pipeline
            </span>
            <span className="h-2 w-2 animate-pulse rounded-full bg-accent-blue" />
          </div>
          <div className="flex h-14 items-end gap-2">
            {bars.map((height, idx) => (
              <motion.div
                key={idx}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { scaleY: [0.75, 1, 0.75] }
                }
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  delay: idx * 0.2,
                  ease: "easeInOut",
                }}
                style={{ height: `${height}%` }}
                className="flex-1 origin-bottom rounded-t-md bg-gradient-to-t from-accent-blue/50 to-accent-violet/80"
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-surface via-surface-elevated to-background p-6">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface text-accent-blue">
        <Layers className="h-5 w-5" aria-hidden="true" />
      </div>
    </div>
  );
}

