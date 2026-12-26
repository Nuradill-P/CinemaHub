import PropTypes from "prop-types";

/**
 * Визуальный рейтинг фильма внутри карточки.
 * Props: score (1–5), reviewsCount
 */
function RatingStars({ score, reviewsCount }) {
  const fullStars = Math.round(score);
  return (
    <div className="rating">
      <span aria-hidden="true">{"★".repeat(fullStars)}{"☆".repeat(5 - fullStars)}</span>
      <span className="rating__value" aria-hidden="true">
        {score.toFixed(1)} {reviewsCount != null && <span>({reviewsCount})</span>}
      </span>
      <span className="visually-hidden">
        Оценка {score.toFixed(1)} из 5{reviewsCount != null && `, отзывов: ${reviewsCount}`}
      </span>
    </div>
  );
}

RatingStars.propTypes = {
  score: PropTypes.number.isRequired,
  reviewsCount: PropTypes.number,
};

export default RatingStars;
