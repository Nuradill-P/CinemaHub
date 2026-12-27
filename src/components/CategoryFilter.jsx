import PropTypes from "prop-types";
import { memo, useEffect, useId, useRef, useState } from "react";

const primaryGenres = ["Все", "Фэнтези", "Приключения", "Драма"];

function CategoryFilter({ categories, activeCategory, onSelect }) {
  const [open, setOpen] = useState(false);
  const disclosure = useRef(null);
  const trigger = useRef(null);
  const menuId = useId();
  const extraGenres = categories.filter((genre) => !primaryGenres.includes(genre));
  const activeExtra = extraGenres.includes(activeCategory);

  useEffect(() => {
    if (!open) return;
    function closeOnOutsideClick(event) {
      if (!disclosure.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, [open]);

  function closeAndRefocus() {
    trigger.current?.focus();
    setOpen(false);
  }

  function renderGenre(category, inMenu = false) {
    return (
      <button
        key={category}
        className="filter"
        type="button"
        aria-pressed={category === activeCategory}
        onClick={() => {
          if (inMenu) closeAndRefocus();
          onSelect?.(category);
        }}
      >
        {category}
      </button>
    );
  }

  return (
    <div className="genre-filters" role="group" aria-label="Жанр фильма">
      {primaryGenres.filter((genre) => categories.includes(genre)).map((genre) => renderGenre(genre))}
      {extraGenres.length > 0 && (
        <div
          className="genre-more"
          ref={disclosure}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
          }}
          onKeyDown={(event) => {
            if (open && event.key === "Escape") {
              event.preventDefault();
              closeAndRefocus();
            }
          }}
        >
          <button
            ref={trigger}
            type="button"
            className="filter genre-more__trigger"
            aria-controls={menuId}
            aria-expanded={open}
            data-active={activeExtra}
            onClick={() => setOpen((current) => !current)}
          >
            {activeExtra ? activeCategory : "Ещё"}
          </button>
          <div id={menuId} className="genre-more__list" role="group" aria-label="Другие жанры" hidden={!open}>
            {extraGenres.map((genre) => renderGenre(genre, true))}
          </div>
        </div>
      )}
    </div>
  );
}

CategoryFilter.propTypes = {
  categories: PropTypes.arrayOf(PropTypes.string).isRequired,
  activeCategory: PropTypes.string,
  onSelect: PropTypes.func,
};

export default memo(CategoryFilter);
