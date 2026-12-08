"use client";

import { createContext, useCallback, useContext, useEffect, useSyncExternalStore } from "react";

const THEME_STORAGE_KEY = "edgemarket-theme";
const THEME_CHANGE_EVENT = "edgemarket-theme-change";
const DEFAULT_THEME = "dark";

const ThemeContext = createContext({
  theme: DEFAULT_THEME,
  setTheme: () => {},
  toggleTheme: () => {},
});

function readStoredTheme() {
  if (typeof window === "undefined") return DEFAULT_THEME;
  const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
  if (saved === "light" || saved === "dark") return saved;
  return document.documentElement.getAttribute("data-theme") || DEFAULT_THEME;
}

function subscribeTheme(callback) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  window.addEventListener(THEME_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(THEME_CHANGE_EVENT, callback);
  };
}

/**
 * Provides persistent Dark/Light theme state synchronized with the `data-theme` root attribute.
 */
export function ThemeProvider({ children }) {
  const theme = useSyncExternalStore(
    subscribeTheme,
    readStoredTheme,
    () => DEFAULT_THEME
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const setTheme = useCallback((nextTheme) => {
    const resolved = nextTheme === "light" ? "light" : "dark";
    window.localStorage.setItem(THEME_STORAGE_KEY, resolved);
    document.documentElement.setAttribute("data-theme", resolved);
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [setTheme, theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
