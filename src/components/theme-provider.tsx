"use client";

import { MotionConfig } from "motion/react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";

type Theme = "dark" | "light";
export type AccentTheme = "blue" | "violet" | "emerald" | "amber";

interface ThemeContextValue {
  theme: Theme;
  accent: AccentTheme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
  setAccent: (accent: AccentTheme) => void;
}

const STORAGE_KEY = "portfolio-theme";
const ACCENT_STORAGE_KEY = "portfolio-accent";
const THEME_EVENT = "portfolio-theme-change";
const ACCENT_EVENT = "portfolio-accent-change";

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

function subscribeTheme(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(THEME_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(THEME_EVENT, callback);
  };
}

function getThemeSnapshot(): Theme {
  const stored = window.localStorage.getItem(STORAGE_KEY);
  return stored === "light" || stored === "dark" ? stored : "dark";
}

function getThemeServerSnapshot(): Theme {
  return "dark";
}

function subscribeAccent(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(ACCENT_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(ACCENT_EVENT, callback);
  };
}

function getAccentSnapshot(): AccentTheme {
  const stored = window.localStorage.getItem(ACCENT_STORAGE_KEY);
  return stored === "blue" ||
    stored === "violet" ||
    stored === "emerald" ||
    stored === "amber"
    ? stored
    : "blue";
}

function getAccentServerSnapshot(): AccentTheme {
  return "blue";
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot
  );
  const accent = useSyncExternalStore(
    subscribeAccent,
    getAccentSnapshot,
    getAccentServerSnapshot
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  useEffect(() => {
    document.documentElement.dataset.accent = accent;
  }, [accent]);

  const setTheme = useCallback((next: Theme) => {
    window.localStorage.setItem(STORAGE_KEY, next);
    document.documentElement.classList.toggle("dark", next === "dark");
    window.dispatchEvent(new Event(THEME_EVENT));
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [theme, setTheme]);

  const setAccent = useCallback((next: AccentTheme) => {
    window.localStorage.setItem(ACCENT_STORAGE_KEY, next);
    document.documentElement.dataset.accent = next;
    window.dispatchEvent(new Event(ACCENT_EVENT));
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ThemeContext.Provider
        value={{ theme, accent, toggleTheme, setTheme, setAccent }}
      >
        {children}
      </ThemeContext.Provider>
    </MotionConfig>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
