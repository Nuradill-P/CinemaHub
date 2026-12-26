import PropTypes from "prop-types";
import Logo from "./Logo";

function Footer({ copyrightText }) {
  return (
    <footer className="site-footer">
      <Logo src="/logo.svg" altText="CinemaHub" width={30} height={30} />
      <p>{copyrightText}</p>
    </footer>
  );
}

Footer.propTypes = {
  copyrightText: PropTypes.string.isRequired,
};

export default Footer;
