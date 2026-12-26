import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import "./Button.css";

function HeroSection({ heading, subheading, linkText, linkTo }) {
  return (
    <section className="hero">
      <div className="hero__content">
        <h1>{heading}</h1>
        <p>{subheading}</p>
        <Link className="btn btn--primary" to={linkTo}>{linkText}</Link>
      </div>
    </section>
  );
}

HeroSection.propTypes = {
  heading: PropTypes.string.isRequired,
  subheading: PropTypes.string,
  linkText: PropTypes.string.isRequired,
  linkTo: PropTypes.string.isRequired,
};

export default HeroSection;
