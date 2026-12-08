"use client";

import { ThemeProvider } from "./ThemeProvider";

/**
 * Consolidated root client providers wrapper.
 */
export default function AppProviders({ children }) {
  return <ThemeProvider>{children}</ThemeProvider>;
}
