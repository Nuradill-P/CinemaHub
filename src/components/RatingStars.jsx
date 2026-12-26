import PropTypes from "prop-types";

/**
 * Визуальный рейтинг фильма внутри карточки.
 * Props: score (1–5), reviewsCount
 */
function RatingStars({ score, reviewsCount = 0 }) {
  const fullStars = Math.round(score);
  return (
    <div className="rating">
      <span aria-hidden="true">{"★".repeat(fullStars)}{"☆".repeat(5 - fullStars)}</span>
      <span className="rating__value" aria-hidden="true">
        {score} <span>({reviewsCount})</span>
      </span>
      <span className="visually-hidden">Оценка {score} из 5, отзывов: {reviewsCount}</span>
    </div>
  );
}

RatingStars.propTypes = {
  score: PropTypes.number.isRequired,
  reviewsCount: PropTypes.number,
};

export default RatingStars;
