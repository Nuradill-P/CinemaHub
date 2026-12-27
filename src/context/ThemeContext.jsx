import PropTypes from "prop-types";
import { createContext, useContext, useEffect, useLayoutEffect, useState } from "react";
import { readPreference, savePreference } from "./preferenceStorage.js";

const ThemeContext = createContext(null);
const systemThemeQuery = "(prefers-color-scheme: dark)";

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    const saved = readPreference("cinemahub-theme", "system");
    return saved === "light" || saved === "dark" ? saved : "system";
  });
  const [systemTheme, setSystemTheme] = useState(() => (
    window.matchMedia(systemThemeQuery).matches ? "dark" : "light"
  ));
  const resolvedTheme = theme === "system" ? systemTheme : theme;

  useLayoutEffect(() => {
    if (theme !== "system") return;
    const media = window.matchMedia(systemThemeQuery);
    const sync = () => setSystemTheme(media.matches ? "dark" : "light");
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, [theme]);

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = resolvedTheme;
  }, [resolvedTheme]);

  useEffect(() => savePreference("cinemahub-theme", theme), [theme]);

  return (
    <ThemeContext.Provider value={{ theme, resolvedTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

ThemeProvider.propTypes = { children: PropTypes.node.isRequired };

export function useTheme() {
  return useContext(ThemeContext);
}
