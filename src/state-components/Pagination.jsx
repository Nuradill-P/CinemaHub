import PropTypes from "prop-types";
import { useState } from "react";

/**
 * ДЗ №3, сценарий 5: пагинация каталога фильмов.
 * Кнопки "Вперёд"/"Назад" и номера страниц, с ограничением мин/макс.
 */
function Pagination({ totalPages = 5 }) {
  const [currentPage, setCurrentPage] = useState(1);

  const goToPage = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  return (
    <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
      <button onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 1}>
        Назад
      </button>

      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <button
          key={page}
          onClick={() => goToPage(page)}
          style={{ fontWeight: page === currentPage ? "bold" : "normal" }}
        >
          {page}
        </button>
      ))}

      <button onClick={() => goToPage(currentPage + 1)} disabled={currentPage === totalPages}>
        Вперёд
      </button>
    </div>
  );
}

Pagination.propTypes = { totalPages: PropTypes.number };

export default Pagination;
