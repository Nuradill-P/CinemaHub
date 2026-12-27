import PropTypes from "prop-types";
import Logo from "./Logo";

function Footer({ copyrightText }) {
  return (
    <footer className="site-footer">
      <div className="site-footer__brand">
        <Logo src="/logo.svg" altText="" width={30} height={30} />
        <p>{copyrightText}</p>
      </div>
      <p>Каталог японской анимации</p>
    </footer>
  );
}

Footer.propTypes = {
  copyrightText: PropTypes.string.isRequired,
};

export default Footer;
