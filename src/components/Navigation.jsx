import PropTypes from "prop-types";
import { NavLink } from "react-router-dom";

/**
 * Навигационное меню шапки сайта.
 * Props: navItems — массив { id, label, link }
 */
function Navigation({ navItems, favoriteCount }) {
  return (
    <nav className="site-nav" aria-label="Основная навигация">
      <ul>
        {navItems.map((item) => (
          <li key={item.id}>
            <NavLink
              to={item.link}
              end={item.link === "/"}
              aria-describedby={item.link === "/favorites" ? "favorites-count" : undefined}
            >
              {item.label}
              {item.link === "/favorites" && (
                <>
                  <span className="site-nav__count" aria-hidden="true">{favoriteCount}</span>
                  <span id="favorites-count" hidden>Количество избранных фильмов: {favoriteCount}</span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

Navigation.propTypes = {
  favoriteCount: PropTypes.number.isRequired,
  navItems: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      label: PropTypes.string.isRequired,
      link: PropTypes.string.isRequired,
    })
  ).isRequired,
};

export default Navigation;
