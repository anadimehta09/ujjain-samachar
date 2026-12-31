"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";

const ThemeContext = createContext({
  theme: "light",
  mounted: false,
  toggle: () => {},
});

// <html> ki "dark" class hi source of truth hai.
// Pehli paint se pehle layout.js ka inline script usse set kar deta hai.
function subscribe(cb) {
  const observer = new MutationObserver(cb);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}
const getTheme = () =>
  document.documentElement.classList.contains("dark") ? "dark" : "light";
const getServerTheme = () => "light";

const subscribeMounted = () => () => {};

export function ThemeProvider({ children }) {
  const theme = useSyncExternalStore(subscribe, getTheme, getServerTheme);
  const mounted = useSyncExternalStore(
    subscribeMounted,
    () => true,
    () => false
  );

  const toggle = useCallback(() => {
    const next = getTheme() === "dark" ? "light" : "dark";
    document.documentElement.classList.toggle("dark", next === "dark");
    try {
      localStorage.setItem("theme", next);
    } catch {}
  }, []);

  const value = useMemo(
    () => ({ theme, mounted, toggle }),
    [theme, mounted, toggle]
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
