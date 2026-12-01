import { useEffect, useState } from "react";

const STORAGE_KEY = "theme";
const DARK_QUERY = "(prefers-color-scheme: dark)";

function readStoredTheme() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === "dark" || stored === "light" ? stored : null;
  } catch {
    return null;
  }
}

function systemTheme() {
  return window.matchMedia(DARK_QUERY).matches ? "dark" : "light";
}

function ThemeToggle() {
  // index.html sets data-theme before first paint; start from that value.
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || readStoredTheme() || systemTheme(),
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  // Follow system changes until the user makes an explicit choice.
  useEffect(() => {
    const media = window.matchMedia(DARK_QUERY);
    function handleChange(event) {
      if (!readStoredTheme()) {
        setTheme(event.matches ? "dark" : "light");
      }
    }
    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  const isDark = theme === "dark";

  function toggleTheme() {
    const next = isDark ? "light" : "dark";
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage unavailable (e.g. privacy mode): the toggle still works for this page view.
    }
    setTheme(next);
  }

  return (
    <button
      type="button"
      className="btn toggle-btn theme-toggle"
      aria-pressed={isDark}
      onClick={toggleTheme}
    >
      Dark mode
    </button>
  );
}

export default ThemeToggle;
