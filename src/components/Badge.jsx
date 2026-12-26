import PropTypes from "prop-types";
import "./Badge.css";

/**
 * Бейдж жанра / статуса фильма.
 * Props: label, colorScheme
 */
function Badge({ label, colorScheme = "green" }) {
  return <span className={`badge badge--${colorScheme}`}>{label}</span>;
}

Badge.propTypes = {
  label: PropTypes.string.isRequired,
  colorScheme: PropTypes.oneOf(["green", "red", "yellow"]),
};

export default Badge;
