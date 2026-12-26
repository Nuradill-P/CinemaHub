import PropTypes from "prop-types";
import { useState } from "react";

/**
 * ДЗ №3, сценарий 3: поисковая строка по каталогу фильмов.
 * Контролируемый инпут, фильтрация "на лету" без отдельной кнопки.
 */
function SearchBar({ movies }) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      <input
        type="text"
        placeholder="Поиск фильма..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      <ul>
        {filteredMovies.map((movie) => (
          <li key={movie.id}>{movie.title}</li>
        ))}
        {filteredMovies.length === 0 && <li>Ничего не найдено</li>}
      </ul>
    </div>
  );
}

SearchBar.propTypes = {
  movies: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
  })).isRequired,
};

export default SearchBar;
