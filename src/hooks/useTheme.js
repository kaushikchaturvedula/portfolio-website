import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
} from "react";
import { flushSync } from "react-dom";

// Theme runtime. The token contract itself lives in `src/styles/_theme.scss`;
// all this does is decide which of the two is active and stamp it onto <html>.
//
// Resolution order: an explicit choice the visitor made (localStorage) wins,
// otherwise we follow the OS. The inline script in public/index.html applies
// the same logic before first paint so there is no light-to-dark flash.

const STORAGE_KEY = "portfolio-theme";
const BAR_COLOR = { dark: "#0d0d0d", light: "#f8fafc" };

const ThemeContext = createContext(null);

const isTheme = (value) => value === "light" || value === "dark";

const readStoredTheme = () => {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return isTheme(stored) ? stored : null;
  } catch {
    // Private mode / blocked storage: fall through to the system preference.
    return null;
  }
};

const readSystemTheme = () =>
  window.matchMedia?.("(prefers-color-scheme: light)").matches ? "light" : "dark";

// Trust the pre-paint script's answer so React's first render agrees with the DOM.
const readInitialTheme = () => {
  const stamped = document.documentElement.dataset.theme;
  return isTheme(stamped) ? stamped : readStoredTheme() || readSystemTheme();
};

export const ThemeProvider = ({ children }) => {
  const [theme, setThemeState] = useState(readInitialTheme);

  // Reflect the active theme onto <html> and the mobile browser chrome.
  // Layout effect so <html> flips before any descendant's passive effect
  // (e.g. DynamicBackground) reads the theme's CSS tokens off it.
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", BAR_COLOR[theme]);
  }, [theme]);

  // Follow the OS only until the visitor expresses a preference of their own.
  useEffect(() => {
    if (readStoredTheme()) return undefined;
    const query = window.matchMedia("(prefers-color-scheme: light)");
    const handleChange = (event) => setThemeState(event.matches ? "light" : "dark");
    query.addEventListener("change", handleChange);
    return () => query.removeEventListener("change", handleChange);
  }, [theme]);

  const setTheme = useCallback((next) => {
    if (!isTheme(next)) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Persisting is a nicety, not a requirement — the switch still works.
    }

    const apply = () => setThemeState(next);
    const reducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Cross-fade the whole page where the browser supports it. Gradients can't
    // be transitioned in CSS, so without this the ground would snap.
    if (document.startViewTransition && !reducedMotion) {
      document.startViewTransition(() => flushSync(apply));
    } else {
      apply();
    }
  }, []);

  const value = useMemo(
    () => ({
      theme,
      isDark: theme === "dark",
      setTheme,
      toggleTheme: () => setTheme(theme === "dark" ? "light" : "dark"),
    }),
    [theme, setTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used inside a <ThemeProvider>");
  return context;
};

export default useTheme;
