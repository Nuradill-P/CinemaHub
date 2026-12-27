import PropTypes from "prop-types";
import { createContext, useContext, useEffect, useState } from "react";
import { localizeMovieDescription } from "../api/movies.js";
import { readPreference, savePreference } from "./preferenceStorage.js";

const FavoritesContext = createContext(null);

function loadFavorites() {
  const saved = readPreference("cinemahub-favorites", []);
  if (!Array.isArray(saved)) return [];
  const valid = saved.filter((movie) => typeof movie?.id === "string" && typeof movie.title === "string");
  return [...new Map(valid.map((movie) => [movie.id, movie])).values()]
    .map(localizeMovieDescription);
}

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(loadFavorites);

  useEffect(() => savePreference("cinemahub-favorites", favorites), [favorites]);

  function toggleFavorite(movie) {
    setFavorites((saved) => saved.some((item) => item.id === movie.id)
      ? saved.filter((item) => item.id !== movie.id)
      : [...saved, movie]);
  }

  return (
    <FavoritesContext.Provider value={{ favorites, favoriteCount: favorites.length, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

FavoritesProvider.propTypes = { children: PropTypes.node.isRequired };

export function useFavorites() {
  return useContext(FavoritesContext);
}
