import PropTypes from "prop-types";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { getMovies } from "../api/movies";
import selectMovies from "../catalog/selectMovies";
import useFetch from "../hooks/useFetch";
import CategoryFilter from "./CategoryFilter";
import Modal from "./Modal";
import MovieCard from "./MovieCard";
import MovieDescription from "./MovieDescription";
import MovieNotice from "./MovieNotice";

export default function MovieCatalog({ standalone = false }) {
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("Все");
  const [sort, setSort] = useState("rating-desc");
  const [previewMovie, setPreviewMovie] = useState(null);
  const { data: movies, status, retry } = useFetch(getMovies);
  const Heading = standalone ? "h1" : "h2";
  const categories = ["Все", ...new Set(movies?.flatMap((movie) => movie.genres))];
  const visible = useMemo(() => (
    movies ? selectMovies(movies, search, genre, sort) : []
  ), [movies, search, genre, sort]);

  return (
    <section className="catalog-section" id="catalog" aria-labelledby="catalog-title">
      <div className="section-heading catalog-header">
        <Heading id="catalog-title">Каталог фильмов</Heading>
        <p>
          Коллекция Studio Ghibli
          {status === "success" && <span> · Фильмов в каталоге: {movies.length}</span>}
        </p>
      </div>

      {status === "loading" && <MovieNotice>Загружаем фильмы…</MovieNotice>}
      {status === "error" && <MovieNotice retry={retry}>Не удалось загрузить каталог.</MovieNotice>}
      {status === "success" && movies.length === 0 && <MovieNotice>Каталог пока пуст.</MovieNotice>}

      {movies?.length > 0 && (
        <>
          <div className="catalog-controls">
            <label>
              Поиск по названию
              <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} />
            </label>
            <label>
              Сортировка
              <select value={sort} onChange={(event) => setSort(event.target.value)}>
                <option value="rating-desc">Сначала высокий рейтинг</option>
                <option value="rating-asc">Сначала низкий рейтинг</option>
                <option value="year-desc">Сначала новые</option>
                <option value="year-asc">Сначала старые</option>
              </select>
            </label>
          </div>

          <CategoryFilter categories={categories} activeCategory={genre} onSelect={setGenre} />

          {visible.length === 0 && <MovieNotice>По этим условиям фильмы не найдены.</MovieNotice>}
          {visible.length > 0 && (
            <div className="movie-grid">
              {visible.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  heading={standalone ? "h2" : "h3"}
                  onPreview={setPreviewMovie}
                />
              ))}
            </div>
          )}
        </>
      )}

      {previewMovie && (
        <Modal isOpen onClose={() => setPreviewMovie(null)}>
          <Modal.Header>{previewMovie.title}</Modal.Header>
          <Modal.Body>
            <MovieDescription description={previewMovie.description} lang={previewMovie.descriptionLang} />
          </Modal.Body>
          <Modal.Footer>
            <Link to={`/movie/${encodeURIComponent(previewMovie.id)}`}>Страница фильма</Link>
            <Modal.Close>Закрыть</Modal.Close>
          </Modal.Footer>
        </Modal>
      )}
    </section>
  );
}

MovieCatalog.propTypes = { standalone: PropTypes.bool };
