import PropTypes from "prop-types";

/**
 * Заголовок секции перед крупными блоками страницы.
 * Props: title, subtitle, align
 */
function SectionHeader({ title, subtitle, align = "left" }) {
  return (
    <div style={{ textAlign: align, color: "#fff", margin: "20px 0" }}>
      <h2>{title}</h2>
      {subtitle && <p style={{ color: "#999" }}>{subtitle}</p>}
    </div>
  );
}

SectionHeader.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
  align: PropTypes.oneOf(["left", "center"]),
};

export default SectionHeader;
