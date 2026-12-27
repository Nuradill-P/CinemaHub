import { Link } from "react-router-dom";
import MovieCard from "../components/MovieCard";
import { useFavorites } from "../context/FavoritesContext";
import useDocumentTitle from "../hooks/useDocumentTitle";

export default function FavoritesPage() {
  const { favorites, favoriteCount } = useFavorites();
  useDocumentTitle("Избранное — CinemaHub");

  return (
    <section className="content-page catalog-section">
      <header className="section-heading catalog-header">
        <h1>Избранное</h1>
        {favoriteCount > 0 && <p className="catalog-count">Фильмов в списке: {favoriteCount}</p>}
      </header>
      {favoriteCount ? (
        <div className="movie-grid">
          {favorites.map((movie) => <MovieCard key={movie.id} movie={movie} heading="h2" />)}
        </div>
      ) : (
        <div className="movie-notice empty-panel">
          <span className="empty-panel__icon" aria-hidden="true">♡</span>
          <p role="status">В избранном пока ничего нет</p>
          <Link className="btn btn--primary" to="/movies">Перейти в каталог</Link>
        </div>
      )}
    </section>
  );
}
