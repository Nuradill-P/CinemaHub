import PropTypes from "prop-types";

/**
 * Навигационное меню шапки сайта.
 * Props: navItems — массив { id, label, link }
 */
function Navigation({ navItems }) {
  return (
    <nav>
      <ul style={{ display: "flex", gap: "16px", listStyle: "none" }}>
        {navItems.map((item) => (
          <li key={item.id}>
            <a href={item.link}>{item.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

Navigation.propTypes = {
  navItems: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      label: PropTypes.string.isRequired,
      link: PropTypes.string.isRequired,
    })
  ).isRequired,
};

export default Navigation;
