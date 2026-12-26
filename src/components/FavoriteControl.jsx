import PropTypes from "prop-types";
import { usePreferences } from "../context/PreferencesContext";

export default function FavoriteControl({ movie }) {
  const { favorites, toggleFavorite } = usePreferences();
  const saved = favorites.some((item) => item.id === movie.id);

  return (
    <button
      type="button"
      className="filter favorite-control"
      aria-pressed={saved}
      aria-label={`Избранное: ${movie.title}`}
      onClick={() => toggleFavorite(movie)}
    >
      <span aria-hidden="true">{saved ? "★" : "☆"}</span> Избранное
    </button>
  );
}

FavoriteControl.propTypes = {
  movie: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
  }).isRequired,
};
