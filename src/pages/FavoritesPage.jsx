import { Link } from "react-router-dom";
import MovieCard from "../components/MovieCard";
import { usePreferences } from "../context/PreferencesContext";

export default function FavoritesPage() {
  const { favorites } = usePreferences();

  return (
    <section className="content-page catalog-section">
      <h1>Избранное</h1>
      {favorites.length ? (
        <div className="movie-grid">
          {favorites.map((movie) => <MovieCard key={movie.id} movie={movie} heading="h2" />)}
        </div>
      ) : (
        <div className="movie-notice">
          <p role="status">Вы пока не добавили фильмы в избранное.</p>
          <Link to="/movies">Открыть каталог</Link>
        </div>
      )}
    </section>
  );
}
