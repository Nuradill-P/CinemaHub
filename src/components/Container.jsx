import PropTypes from "prop-types";

/**
 * Обертка для центрирования и ограничения ширины секций страницы.
 * Props: children, maxWidth
 */
function Container({ children, maxWidth = "1100px" }) {
  return (
    <div style={{ maxWidth, margin: "0 auto", padding: "0 16px" }}>
      {children}
    </div>
  );
}

Container.propTypes = {
  children: PropTypes.node.isRequired,
  maxWidth: PropTypes.string,
};

export default Container;
