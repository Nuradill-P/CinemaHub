import PropTypes from "prop-types";

/**
 * Обертка для центрирования и ограничения ширины секций страницы.
 * Props: children, maxWidth
 */
function Container({ children, maxWidth = "1200px" }) {
  return (
    <div className="container" style={{ maxWidth }}>
      {children}
    </div>
  );
}

Container.propTypes = {
  children: PropTypes.node.isRequired,
  maxWidth: PropTypes.string,
};

export default Container;
