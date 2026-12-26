import PropTypes from "prop-types";

/**
 * Логотип кинотеатра. Используется в Header и Footer.
 * Props: src, altText, width, height
 */
function Logo({ src, altText, width = 40, height = 40 }) {
  return <img src={src} alt={altText} width={width} height={height} />;
}

Logo.propTypes = {
  src: PropTypes.string.isRequired,
  altText: PropTypes.string.isRequired,
  width: PropTypes.number,
  height: PropTypes.number,
};

export default Logo;
