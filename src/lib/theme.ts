export const THEME_STORAGE_KEY = "theme";

export type Theme = "light" | "dark";

/* runs in <head> before the page paints, so there is no flash of the wrong theme:
   a saved choice wins, otherwise the system theme is used.
   it lives here, not in ThemeToggle, because the server layout cannot read
   plain values out of a "use client" file */
export const themeScript = `(function () {
  try {
    var saved = localStorage.getItem("${THEME_STORAGE_KEY}");
    var system = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
    document.documentElement.dataset.theme = saved === "light" || saved === "dark" ? saved : system;
  } catch (e) {}
})();`;
