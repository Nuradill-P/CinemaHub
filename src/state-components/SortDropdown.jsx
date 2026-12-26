import PropTypes from "prop-types";
import { useState } from "react";

/**
 * ДЗ №3, сценарий 8: сортировка фильмов.
 * В оригинале — "по цене и рейтингу"; в теме кино адаптировано
 * на "по рейтингу и году выпуска" (рейтинг оставлен как есть).
 */
function SortDropdown({ movies }) {
  const [sortBy, setSortBy] = useState("rating-desc");

  const sortedMovies = [...movies].sort((a, b) => {
    switch (sortBy) {
      case "rating-desc":
        return b.rating - a.rating;
      case "rating-asc":
        return a.rating - b.rating;
      case "year-desc":
        return b.year - a.year;
      case "year-asc":
        return a.year - b.year;
      default:
        return 0;
    }
  });

  return (
    <div>
      <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
        <option value="rating-desc">Рейтинг: сначала высокий</option>
        <option value="rating-asc">Рейтинг: сначала низкий</option>
        <option value="year-desc">Год: сначала новые</option>
        <option value="year-asc">Год: сначала старые</option>
      </select>
      <ul>
        {sortedMovies.map((movie) => (
          <li key={movie.id}>
            {movie.title} — ★{movie.rating} ({movie.year})
          </li>
        ))}
      </ul>
    </div>
  );
}

SortDropdown.propTypes = {
  movies: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    rating: PropTypes.number.isRequired,
    year: PropTypes.number.isRequired,
  })).isRequired,
};

export default SortDropdown;
