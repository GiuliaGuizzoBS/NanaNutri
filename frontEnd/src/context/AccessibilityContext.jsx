import { useCallback, useEffect, useMemo, useState } from "react";

import { themeStyles } from "./accessibilityConfig";
import { AccessibilityContext } from "./accessibilityContextValue";

const STORAGE_KEY = "nananutri-theme";

export function AccessibilityProvider({ children }) {
  const [theme, setThemeState] = useState(() => {
    const storedTheme = localStorage.getItem(STORAGE_KEY) || "dark";
    return themeStyles[storedTheme] ? storedTheme : "dark";
  });

  const setTheme = useCallback((nextTheme) => {
    const normalizedTheme = themeStyles[nextTheme] ? nextTheme : "dark";
    setThemeState(normalizedTheme);
    localStorage.setItem(STORAGE_KEY, normalizedTheme);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const value = useMemo(
    () => ({
      theme,
      setTheme,
      styles: themeStyles[theme],
      isDark: theme !== "light"
    }),
    [theme, setTheme]
  );

  return (
    <AccessibilityContext.Provider value={value}>
      {children}
    </AccessibilityContext.Provider>
  );
}
