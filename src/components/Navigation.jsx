import PropTypes from "prop-types";
import { NavLink } from "react-router-dom";

/**
 * Навигационное меню шапки сайта.
 * Props: navItems — массив { id, label, link }
 */
function Navigation({ navItems }) {
  return (
    <nav className="site-nav" aria-label="Основная навигация">
      <ul>
        {navItems.map((item) => (
          <li key={item.id}>
            <NavLink to={item.link} end={item.link === "/"}>
              {item.label}
            </NavLink>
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
