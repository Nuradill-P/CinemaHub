import PropTypes from "prop-types";

/**
 * Заголовок секции перед крупными блоками страницы.
 * Props: title, subtitle, align
 */
function SectionHeader({ title, subtitle, align = "left" }) {
  return (
    <div className="section-heading" style={{ textAlign: align }}>
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}

SectionHeader.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
  align: PropTypes.oneOf(["left", "center"]),
};

export default SectionHeader;
