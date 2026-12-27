import PropTypes from "prop-types";
import { memo } from "react";
import { Link } from "react-router-dom";
import Badge from "./Badge";
import FavoriteControl from "./FavoriteControl";
import Poster from "./Poster";
import RatingStars from "./RatingStars";
import "./MovieCard.css";

function MovieCard({ movie, heading = "h3", onPreview }) {
  const { id, title, description, descriptionLang, imageUrl, rating, year, genres } = movie;
  const Heading = heading;
  const filmPath = `/movie/${encodeURIComponent(id)}`;

  return (
    <article className="movie-card">
      <div className="movie-card__art">
        <Poster url={imageUrl} title={title} />
        <FavoriteControl movie={movie} iconOnly />
      </div>
      <div className="movie-card__body">
        <div className="movie-card__top">
          <Heading><Link to={filmPath}>{title}</Link></Heading>
        </div>
        <div className="movie-card__meta">
          {year != null && <span>{year}</span>}
          {genres?.[0] && <Badge label={genres[0]} colorScheme="yellow" />}
        </div>
        {rating != null && <RatingStars score={rating} />}
        {description && <p className="movie-card__desc" lang={descriptionLang}>{description}</p>}
        <div className="movie-card__actions">
          <Link className="movie-card__details" to={filmPath} aria-label={`Подробнее: ${title}`}>
            Подробнее <span aria-hidden="true">→</span>
          </Link>
          {onPreview && (
          <button
            type="button"
            className="filter movie-card__preview"
            aria-label={`Быстрый просмотр: ${title}`}
            aria-haspopup="dialog"
            onClick={(event) => {
              event.currentTarget.focus({ preventScroll: true });
              onPreview(movie);
            }}
          >
            Быстрый просмотр
          </button>
          )}
        </div>
      </div>
    </article>
  );
}

MovieCard.propTypes = {
  movie: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string,
    descriptionLang: PropTypes.string,
    imageUrl: PropTypes.string,
    rating: PropTypes.number,
    year: PropTypes.number,
    genres: PropTypes.arrayOf(PropTypes.string),
  }).isRequired,
  heading: PropTypes.string,
  onPreview: PropTypes.func,
};

export default memo(MovieCard);
