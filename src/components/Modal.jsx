import PropTypes from "prop-types";
import { createContext, useContext, useEffect, useId, useRef } from "react";

const ModalContext = createContext(null);
const focusableSelector = "a[href], button, input, select, textarea, [tabindex], [contenteditable]";

function Modal({ isOpen, onClose, children }) {
  const dialogRef = useRef(null);
  const pointerStartedOnBackdrop = useRef(false);
  const titleId = useId();

  useEffect(() => {
    if (!isOpen) return;

    const dialog = dialogRef.current;
    const trigger = document.activeElement;
    dialog.showModal();

    return () => {
      pointerStartedOnBackdrop.current = false;
      dialog.close();
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
    };
  }, [isOpen]);

  function keepFocusInside(event) {
    if (event.key !== "Tab" || !isOpen) return;

    const dialog = event.currentTarget;
    const focusable = [...dialog.querySelectorAll(focusableSelector)].filter((element) =>
      element.tabIndex >= 0 && !element.matches(":disabled") && !element.closest("[inert]") &&
      element.getClientRects().length > 0 && getComputedStyle(element).visibility === "visible",
    );
    const first = focusable[0];
    const last = focusable.at(-1);
    const active = document.activeElement;
    const boundary = event.shiftKey ? first : last;

    if (active === boundary || !focusable.includes(active)) {
      event.preventDefault();
      (event.shiftKey ? last : first)?.focus();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="trailer-dialog"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onKeyDown={keepFocusInside}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onPointerDown={(event) => {
        pointerStartedOnBackdrop.current = event.target === event.currentTarget;
      }}
      onClick={(event) => {
        const startedOnBackdrop = pointerStartedOnBackdrop.current;
        pointerStartedOnBackdrop.current = false;
        if (startedOnBackdrop && event.target === event.currentTarget) onClose();
      }}
    >
      <ModalContext.Provider value={{ isOpen, titleId, close: onClose }}>
        <div className="trailer-dialog__panel">
          {children}
        </div>
      </ModalContext.Provider>
    </dialog>
  );
}

function Header({ children }) {
  const { titleId } = useContext(ModalContext);
  return <header className="trailer-dialog__header"><h2 id={titleId}>{children}</h2></header>;
}

function Body({ children }) {
  return <div className="trailer-dialog__body">{children}</div>;
}

function Footer({ children }) {
  return <footer className="trailer-dialog__footer">{children}</footer>;
}

function Close({ children }) {
  const { isOpen, close } = useContext(ModalContext);
  return <button type="button" className="filter" disabled={!isOpen} onClick={close}>{children}</button>;
}

Modal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  children: PropTypes.node.isRequired,
};

Header.propTypes = { children: PropTypes.node.isRequired };
Body.propTypes = { children: PropTypes.node.isRequired };
Footer.propTypes = { children: PropTypes.node.isRequired };
Close.propTypes = { children: PropTypes.node.isRequired };

Modal.Header = Header;
Modal.Body = Body;
Modal.Footer = Footer;
Modal.Close = Close;

export default Modal;
