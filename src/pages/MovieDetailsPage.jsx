import { Link, useParams } from "react-router-dom";
import { getMovie } from "../api/movies";
import useFetch from "../hooks/useFetch";
import useDocumentTitle from "../hooks/useDocumentTitle";
import Badge from "../components/Badge";
import FavoriteControl from "../components/FavoriteControl";
import MovieDescription from "../components/MovieDescription";
import MovieNotice from "../components/MovieNotice";
import Poster from "../components/Poster";

export default function MovieDetailsPage() {
  const { id } = useParams();
  const { data: movie, status, retry } = useFetch(getMovie, id);
  let title = "Загрузка фильма";
  if (status === "error") title = "Ошибка загрузки";
  if (status === "success") title = movie?.title ?? "Фильм не найден";
  useDocumentTitle(`${title} — CinemaHub`);

  return (
    <section className="content-page">
      <Link className="btn btn--secondary" to="/movies">К каталогу</Link>
      {status === "loading" && (
        <>
          <h1>Информация о фильме</h1>
          <MovieNotice loading>Загружаем данные фильма…</MovieNotice>
        </>
      )}
      {status === "error" && (
        <>
          <h1>Информация о фильме</h1>
          <MovieNotice retry={retry}>Не удалось загрузить данные фильма.</MovieNotice>
        </>
      )}
      {status === "success" && !movie && <h1>Фильм не найден</h1>}

      {movie && (
        <article className="movie-details">
          <Poster url={movie.bannerUrl} title={movie.title} backdrop />
          <Poster key={movie.id} url={movie.imageUrl} title={movie.title} />
          <div className="movie-details__info">
            <h1>{movie.title}</h1>
            {movie.originalTitle && movie.originalTitle !== movie.title && <p lang="en">{movie.originalTitle}</p>}
            <div className="movie-details__genres">
              {movie.genres.map((genre) => <Badge key={genre} label={genre} colorScheme="yellow" />)}
            </div>
            <dl className="movie-details__facts">
              {movie.year != null && <div><dt>Год</dt><dd>{movie.year}</dd></div>}
              {movie.director && <div><dt>Режиссёр</dt><dd>{movie.director}</dd></div>}
              {movie.duration != null && <div><dt>Продолжительность</dt><dd>{movie.duration} мин</dd></div>}
              {movie.rating != null && <div><dt>Рейтинг</dt><dd>{movie.rating.toFixed(1)} / 5</dd></div>}
            </dl>
            <MovieDescription description={movie.description} lang={movie.descriptionLang} />
            <FavoriteControl movie={movie} />
          </div>
        </article>
      )}
    </section>
  );
}
