import PropTypes from "prop-types";
import { useEffect, useId, useRef } from "react";

/**
 * Модальное окно с трейлером фильма.
 * Props: isOpen, title, onClose
 */
function Modal({ isOpen, title, onClose, children }) {
  const dialogRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      className="trailer-dialog"
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="trailer-dialog__panel">
        <div className="trailer-dialog__header">
          <h2 id={titleId}>{title}</h2>
          <button type="button" className="filter" aria-label="Закрыть трейлер" onClick={onClose}>✕</button>
        </div>
        {children}
      </div>
    </dialog>
  );
}

Modal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  title: PropTypes.string.isRequired,
  onClose: PropTypes.func.isRequired,
  children: PropTypes.node,
};

export default Modal;
