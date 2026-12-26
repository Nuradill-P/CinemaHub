import PropTypes from "prop-types";

/**
 * Фильтр по жанрам фильмов.
 * Props: categories (массив жанров), activeCategory
 */
function CategoryFilter({ categories, activeCategory, onSelect }) {
  return (
    <div className="genre-filters" role="group" aria-label="Жанр фильма">
      {categories.map((category) => (
        <button
          key={category}
          className="filter"
          type="button"
          aria-pressed={category === activeCategory}
          onClick={() => onSelect && onSelect(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

CategoryFilter.propTypes = {
  categories: PropTypes.arrayOf(PropTypes.string).isRequired,
  activeCategory: PropTypes.string,
  onSelect: PropTypes.func,
};

export default CategoryFilter;
