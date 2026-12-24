"use client";

import { useCallback, useRef, useState, type HTMLAttributes, type MouseEvent } from "react";
import { cn } from "@/lib/utils";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
}

export function Card({
  className,
  interactive = false,
  onMouseMove,
  children,
  ...props
}: CardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [spotlight, setSpotlight] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const handleMouseMove = useCallback(
    (event: MouseEvent<HTMLDivElement>) => {
      if (interactive && cardRef.current) {
        const rect = cardRef.current.getBoundingClientRect();
        setSpotlight({
          x: event.clientX - rect.left,
          y: event.clientY - rect.top,
          active: true,
        });
      }
      onMouseMove?.(event);
    },
    [interactive, onMouseMove]
  );

  const handleMouseLeave = useCallback(() => {
    if (interactive) {
      setSpotlight((prev) => ({ ...prev, active: false }));
    }
  }, [interactive]);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "relative overflow-hidden rounded-xl border border-border bg-surface text-foreground transition-all duration-200",
        interactive &&
          "hover:-translate-y-0.5 hover:border-border-strong hover:bg-surface-elevated/70 hover:shadow-lg",
        className
      )}
      {...props}
    >
      {interactive ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-xl transition-opacity duration-300"
          style={{
            opacity: spotlight.active ? 1 : 0,
            background: `radial-gradient(360px circle at ${spotlight.x}px ${spotlight.y}px, var(--accent-soft), transparent 70%)`,
          }}
        />
      ) : null}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

export function CardHeader({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("flex flex-col space-y-1.5 p-6", className)} {...props} />
  );
}

export function CardTitle({
  className,
  ...props
}: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn(
        "text-lg font-semibold tracking-tight text-foreground",
        className
      )}
      {...props}
    />
  );
}

export function CardDescription({
  className,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn("text-sm leading-relaxed text-muted", className)}
      {...props}
    />
  );
}

export function CardContent({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("p-6 pt-0", className)} {...props} />;
}

export function CardFooter({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex items-center gap-3 p-6 pt-0", className)}
      {...props}
    />
  );
}
