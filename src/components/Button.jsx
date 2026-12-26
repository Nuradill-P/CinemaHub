import PropTypes from "prop-types";
import "./Button.css";

/**
 * Универсальная кнопка сайта.
 * Props:
 *  - text: строка на кнопке
 *  - variant: "primary" | "secondary" | "outline"
 *  - isDisabled: заблокирована ли кнопка
 *  - onClick: обработчик клика
 */
function Button({ text, variant = "primary", isDisabled = false, onClick }) {
  return (
    <button
      type="button"
      className={`btn btn--${variant}`}
      disabled={isDisabled}
      onClick={onClick}
    >
      {text}
    </button>
  );
}

Button.propTypes = {
  text: PropTypes.string.isRequired,
  variant: PropTypes.oneOf(["primary", "secondary", "outline"]),
  isDisabled: PropTypes.bool,
  onClick: PropTypes.func,
};

export default Button;
