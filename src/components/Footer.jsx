import PropTypes from "prop-types";
import Logo from "./Logo";

/**
 * Подвал сайта.
 * Props: copyrightText, socialLinks — массив { platform, url, icon }
 */
function Footer({ copyrightText, socialLinks }) {
  return (
    <footer className="site-footer">
      <Logo src="/logo.svg" altText="CinemaHub" width={30} height={30} />
      <ul>
        {socialLinks.map((s) => (
          <li key={s.platform}>
            <a href={s.url} aria-label={`${s.icon} — ${s.platform}`}>{s.icon}</a>
          </li>
        ))}
      </ul>
      <p>{copyrightText}</p>
    </footer>
  );
}

Footer.propTypes = {
  copyrightText: PropTypes.string.isRequired,
  socialLinks: PropTypes.arrayOf(
    PropTypes.shape({
      platform: PropTypes.string.isRequired,
      url: PropTypes.string.isRequired,
      icon: PropTypes.string.isRequired,
    })
  ).isRequired,
};

export default Footer;
