"use client";

import { useTheme, type AccentTheme } from "@/components/theme-provider";
import { cn } from "@/lib/utils";

const ACCENT_OPTIONS: {
  id: AccentTheme;
  label: string;
  swatchClass: string;
}[] = [
  { id: "blue", label: "Electric Blue", swatchClass: "bg-blue-500" },
  { id: "violet", label: "Violet", swatchClass: "bg-violet-500" },
  { id: "emerald", label: "Emerald", swatchClass: "bg-emerald-500" },
  { id: "amber", label: "Amber", swatchClass: "bg-amber-500" },
];

export function AccentPicker() {
  const { accent, setAccent } = useTheme();

  return (
    <div
      role="group"
      aria-label="Accent color theme"
      className="flex h-9 items-center gap-1.5 rounded-lg border border-border bg-surface px-2"
    >
      {ACCENT_OPTIONS.map((option) => {
        const isActive = accent === option.id;
        return (
          <button
            key={option.id}
            type="button"
            onClick={() => setAccent(option.id)}
            aria-label={`Use ${option.label} theme`}
            aria-pressed={isActive}
            title={option.label}
            className={cn(
              "h-4 w-4 cursor-pointer rounded-full transition-transform",
              option.swatchClass,
              isActive
                ? "scale-110 ring-2 ring-foreground ring-offset-2 ring-offset-surface"
                : "opacity-65 hover:scale-105 hover:opacity-100"
            )}
          />
        );
      })}
    </div>
  );
}

