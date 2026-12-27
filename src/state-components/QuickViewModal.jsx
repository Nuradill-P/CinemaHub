import PropTypes from "prop-types";
import { useState } from "react";

/**
 * ДЗ №3, сценарий 2: модалка быстрого просмотра фильма.
 * Открывается кликом по карточке, закрывается крестиком или кликом по оверлею.
 */
function QuickViewModal({ movies }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeMovie, setActiveMovie] = useState(null);

  const openModal = (movie) => {
    setActiveMovie(movie);
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  return (
    <div>
      <div style={{ display: "flex", gap: "12px" }}>
        {movies.map((movie) => (
          <div
            key={movie.id}
            onClick={() => openModal(movie)}
            style={{ cursor: "pointer", padding: "8px", border: "1px solid #333" }}
          >
            {movie.title}
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div
          onClick={closeModal}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.7)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ background: "#1a1a1a", color: "#fff", padding: "20px", borderRadius: "8px" }}
          >
            <button onClick={closeModal} style={{ float: "right" }}>
              ✕
            </button>
            <h3>{activeMovie?.title}</h3>
            <p>{activeMovie?.description}</p>
          </div>
        </div>
      )}
    </div>
  );
}

QuickViewModal.propTypes = {
  movies: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string,
  })).isRequired,
};

export default QuickViewModal;
