import PropTypes from "prop-types";
import { createContext, useContext, useEffect, useLayoutEffect, useState } from "react";
import { localizeMovieDescription } from "../api/movies.js";

const PreferencesContext = createContext(null);

function readPreference(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function savePreference(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // При недоступном хранилище настройки действуют до перезагрузки.
  }
}

function loadFavorites() {
  const saved = readPreference("cinemahub-favorites", []);
  if (!Array.isArray(saved)) return [];
  const valid = saved.filter((movie) => typeof movie?.id === "string" && typeof movie.title === "string");
  return [...new Map(valid.map((movie) => [movie.id, movie])).values()]
    .map(localizeMovieDescription);
}

export function PreferencesProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    const saved = readPreference("cinemahub-theme", "system");
    return saved === "light" || saved === "dark" ? saved : "system";
  });
  const [favorites, setFavorites] = useState(loadFavorites);

  useLayoutEffect(() => {
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
    const applyTheme = () => {
      document.documentElement.dataset.theme = theme === "system"
        ? (systemTheme.matches ? "dark" : "light")
        : theme;
    };
    applyTheme();

    if (theme === "system") {
      systemTheme.addEventListener("change", applyTheme);
      return () => systemTheme.removeEventListener("change", applyTheme);
    }
  }, [theme]);

  useEffect(() => savePreference("cinemahub-theme", theme), [theme]);
  useEffect(() => savePreference("cinemahub-favorites", favorites), [favorites]);

  function toggleFavorite(movie) {
    setFavorites((saved) => saved.some((item) => item.id === movie.id)
      ? saved.filter((item) => item.id !== movie.id)
      : [...saved, movie]);
  }

  return (
    <PreferencesContext.Provider value={{ theme, setTheme, favorites, toggleFavorite }}>
      {children}
    </PreferencesContext.Provider>
  );
}

PreferencesProvider.propTypes = { children: PropTypes.node.isRequired };

export function usePreferences() {
  return useContext(PreferencesContext);
}
