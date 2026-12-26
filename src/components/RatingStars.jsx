import PropTypes from "prop-types";

/**
 * Визуальный рейтинг фильма внутри карточки.
 * Props: score (1–5), reviewsCount
 */
function RatingStars({ score, reviewsCount = 0 }) {
  const fullStars = Math.round(score);
  return (
    <div>
      {"★".repeat(fullStars)}
      {"☆".repeat(5 - fullStars)}
      <span style={{ marginLeft: 6, fontSize: 12, color: "#999" }}>
        ({reviewsCount})
      </span>
    </div>
  );
}

RatingStars.propTypes = {
  score: PropTypes.number.isRequired,
  reviewsCount: PropTypes.number,
};

export default RatingStars;
