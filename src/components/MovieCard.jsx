import PropTypes from "prop-types";
import RatingStars from "./RatingStars";
import Badge from "./Badge";
import "./MovieCard.css";

/**
 * Карточка фильма — центральная сущность проекта.
 * Props: title, description, imageUrl, rating, reviewsCount, genre
 */
function MovieCard({ title, description, imageUrl, rating, reviewsCount, genre }) {
  return (
    <article className="movie-card">
      <img className="movie-card__poster" src={imageUrl} alt={title} />
      <div className="movie-card__body">
        <div className="movie-card__top">
          <h3>{title}</h3>
          <Badge label={genre} colorScheme="yellow" />
        </div>
        <p className="movie-card__desc">{description}</p>
        <RatingStars score={rating} reviewsCount={reviewsCount} />
      </div>
    </article>
  );
}

MovieCard.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  imageUrl: PropTypes.string.isRequired,
  rating: PropTypes.number.isRequired,
  reviewsCount: PropTypes.number,
  genre: PropTypes.string,
};

export default MovieCard;
