import PropTypes from "prop-types";
import Button from "./Button";

/**
 * Hero-блок главного экрана (например, featured-фильм).
 * Props: heading, subheading, buttonText
 */
function HeroSection({ heading, subheading, buttonText, onTrailerClick }) {
  return (
    <section className="hero">
      <div className="hero__content">
        <h1>{heading}</h1>
        <p>{subheading}</p>
        <Button text={buttonText} onClick={onTrailerClick} />
      </div>
    </section>
  );
}

HeroSection.propTypes = {
  heading: PropTypes.string.isRequired,
  subheading: PropTypes.string,
  buttonText: PropTypes.string.isRequired,
  onTrailerClick: PropTypes.func,
};

export default HeroSection;
