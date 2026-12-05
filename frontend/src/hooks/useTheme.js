import { useSyncExternalStore } from "react";

const STORAGE_KEY = "codearena-theme";
const THEME_PREFIX = "codearena-";
const listeners = new Set();

// index.html sets data-theme before React loads, so the DOM is the source of truth.
function getMode() {
  return document.documentElement.getAttribute("data-theme") === `${THEME_PREFIX}dark`
    ? "dark"
    : "light";
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function setMode(mode) {
  document.documentElement.setAttribute("data-theme", `${THEME_PREFIX}${mode}`);
  try {
    localStorage.setItem(STORAGE_KEY, mode);
  } catch {
    // storage unavailable (e.g. private mode): the choice just won't persist
  }
  listeners.forEach((listener) => listener());
}

function useTheme() {
  const mode = useSyncExternalStore(subscribe, getMode);
  const isDark = mode === "dark";

  return {
    mode,
    isDark,
    toggleTheme: () => setMode(isDark ? "light" : "dark"),
  };
}

export default useTheme;
