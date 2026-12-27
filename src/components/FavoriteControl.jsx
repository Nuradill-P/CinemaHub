import PropTypes from "prop-types";
import { useFavorites } from "../context/FavoritesContext";

export default function FavoriteControl({ movie, iconOnly = false }) {
  const { favorites, toggleFavorite } = useFavorites();
  const saved = favorites.some((item) => item.id === movie.id);

  return (
    <button
      type="button"
      className={iconOnly ? "filter favorite-control favorite-control--icon" : "filter favorite-control"}
      aria-pressed={saved}
      aria-label={`Избранное: ${movie.title}`}
      onClick={() => toggleFavorite(movie)}
    >
      <span aria-hidden="true">{saved ? "♥" : "♡"}</span>
      {!iconOnly && " Избранное"}
    </button>
  );
}

FavoriteControl.propTypes = {
  iconOnly: PropTypes.bool,
  movie: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
  }).isRequired,
};
