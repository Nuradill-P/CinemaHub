import PropTypes from "prop-types";

/**
 * Фильтр по жанрам фильмов.
 * Props: categories (массив жанров), activeCategory
 */
function CategoryFilter({ categories, activeCategory, onSelect }) {
  return (
    <div style={{ display: "flex", gap: "8px" }}>
      {categories.map((category) => (
        <button
          key={category}
          className={category === activeCategory ? "filter filter--active" : "filter"}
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
