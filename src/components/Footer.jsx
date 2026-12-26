import PropTypes from "prop-types";
import Logo from "./Logo";

/**
 * Подвал сайта.
 * Props: copyrightText, socialLinks — массив { platform, url, icon }
 */
function Footer({ copyrightText, socialLinks }) {
  return (
    <footer style={{ padding: "24px", color: "#999", textAlign: "center" }}>
      <Logo src="/logo.svg" altText="CinemaHub" width={30} height={30} />
      <ul style={{ display: "flex", justifyContent: "center", gap: "12px", listStyle: "none" }}>
        {socialLinks.map((s) => (
          <li key={s.platform}>
            <a href={s.url}>{s.icon}</a>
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
