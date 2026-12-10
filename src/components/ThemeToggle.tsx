"use client";

import { useEffect } from "react";
import { THEME_STORAGE_KEY as STORAGE_KEY, type Theme } from "@/lib/theme";

const systemTheme = (): Theme =>
  window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";

const savedTheme = (): string | null => {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
};

const saveTheme = (theme: Theme | null) => {
  try {
    if (theme) localStorage.setItem(STORAGE_KEY, theme);
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* private browsing can block storage, the toggle still works for this visit */
  }
};

export default function ThemeToggle() {
  /* until a theme is picked, follow the system live, e.g. when it switches at sunset */
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: light)");

    const handleChange = () => {
      if (!savedTheme()) document.documentElement.dataset.theme = systemTheme();
    };

    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  const toggle = () => {
    const root = document.documentElement;
    const next: Theme = root.dataset.theme === "light" ? "dark" : "light";

    root.dataset.theme = next;

    /* switching back to the system's own theme hands control back to the system */
    saveTheme(next === systemTheme() ? null : next);
  };

  /* both icons are rendered and CSS shows the right one, so the server and
     browser output match whatever theme the visitor has */
  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label="Switch between light and dark theme"
      title="Switch theme"
    >
      <i className="fa-solid fa-sun theme-icon-sun"></i>
      <i className="fa-solid fa-moon theme-icon-moon"></i>
    </button>
  );
}
