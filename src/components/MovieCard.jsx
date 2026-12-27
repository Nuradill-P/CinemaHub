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

  return (
    <article className="movie-card">
      <Poster url={imageUrl} title={title} />
      <div className="movie-card__body">
        <div className="movie-card__top">
          <Heading><Link to={`/movie/${encodeURIComponent(id)}`}>{title}</Link></Heading>
          {genres?.[0] && <Badge label={genres[0]} colorScheme="yellow" />}
        </div>
        {year != null && <p className="movie-card__meta">{year}</p>}
        {rating != null && <RatingStars score={rating} />}
        {description && <p className="movie-card__desc" lang={descriptionLang}>{description}</p>}
        <FavoriteControl movie={movie} />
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
