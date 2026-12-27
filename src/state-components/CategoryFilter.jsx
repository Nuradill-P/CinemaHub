import PropTypes from "prop-types";
import { useState } from "react";

const CATEGORIES = ["All", "Фантастика", "Драма", "Комедия"];

/**
 * ДЗ №3, сценарий 4: активный фильтр по жанрам.
 * Хранит выбранный жанр и подсвечивает активную кнопку.
 */
function CategoryFilter({ movies }) {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredMovies =
    selectedCategory === "All"
      ? movies
      : movies.filter((movie) => movie.genre === selectedCategory);

  return (
    <div>
      <div style={{ display: "flex", gap: "8px" }}>
        {CATEGORIES.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            style={{
              fontWeight: category === selectedCategory ? "bold" : "normal",
              background: category === selectedCategory ? "#e50914" : "#2a2a2a",
              color: "#fff",
            }}
          >
            {category}
          </button>
        ))}
      </div>
      <ul>
        {filteredMovies.map((movie) => (
          <li key={movie.id}>{movie.title}</li>
        ))}
      </ul>
    </div>
  );
}

CategoryFilter.propTypes = {
  movies: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    genre: PropTypes.string.isRequired,
  })).isRequired,
};

export default CategoryFilter;
