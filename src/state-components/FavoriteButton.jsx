import PropTypes from "prop-types";
import { useState } from "react";

/**
 * ДЗ №3, сценарий 7: кнопка "Избранное" (сердечко) + счётчик в шапке.
 * favoriteCount и onToggle приходят сверху, чтобы несколько карточек
 * могли обновлять один общий счётчик в Header.
 */
function FavoriteButton({ onToggle }) {
  const [isFavorite, setIsFavorite] = useState(false);

  const handleClick = () => {
    const next = !isFavorite;
    setIsFavorite(next);
    onToggle?.(next ? 1 : -1);
  };

  return (
    <button onClick={handleClick} style={{ fontSize: "20px", background: "none", border: "none" }}>
      {isFavorite ? "❤️" : "🤍"}
    </button>
  );
}

/** Демонстрация: несколько карточек + общий счётчик избранного в шапке. */
function FavoritesDemo({ movies }) {
  const [favoriteCount, setFavoriteCount] = useState(0);

  const handleToggle = (delta) => setFavoriteCount((prev) => prev + delta);

  return (
    <div>
      <div>Избранное: {favoriteCount} ❤️</div>
      {movies.map((movie) => (
        <div key={movie.id} style={{ display: "flex", gap: "8px", alignItems: "center" }}>
          <span>{movie.title}</span>
          <FavoriteButton onToggle={handleToggle} />
        </div>
      ))}
    </div>
  );
}

FavoriteButton.propTypes = { onToggle: PropTypes.func };

FavoritesDemo.propTypes = {
  movies: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
  })).isRequired,
};

export default FavoriteButton;
export { FavoritesDemo };
