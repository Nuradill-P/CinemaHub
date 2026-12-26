import PropTypes from "prop-types";
import Button from "./Button";

/**
 * Hero-блок главного экрана (например, featured-фильм).
 * Props: heading, subheading, buttonText
 */
function HeroSection({ heading, subheading, buttonText }) {
  return (
    <section style={{ padding: "60px 20px", textAlign: "center", color: "#fff" }}>
      <h1>{heading}</h1>
      <p>{subheading}</p>
      <Button text={buttonText} variant="primary" onClick={() => alert("Смотреть трейлер")} />
    </section>
  );
}

HeroSection.propTypes = {
  heading: PropTypes.string.isRequired,
  subheading: PropTypes.string,
  buttonText: PropTypes.string.isRequired,
};

export default HeroSection;
