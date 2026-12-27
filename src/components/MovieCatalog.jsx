import PropTypes from "prop-types";
import { useCallback, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { getMovies } from "../api/movies";
import selectMovies from "../catalog/selectMovies";
import useFetch from "../hooks/useFetch";
import CategoryFilter from "./CategoryFilter";
import Modal from "./Modal";
import MovieCard from "./MovieCard";
import MovieDescription from "./MovieDescription";
import MovieNotice from "./MovieNotice";

const defaults = { search: "", genre: "Все", sort: "rating-desc" };
const sortOptions = [
  ["rating-desc", "Сначала высокий рейтинг"],
  ["rating-asc", "Сначала низкий рейтинг"],
  ["year-desc", "Сначала новые"],
  ["year-asc", "Сначала старые"],
];

export default function MovieCatalog({ standalone = false }) {
  const [params, setParams] = useSearchParams();
  const [previewMovie, setPreviewMovie] = useState(null);
  const searchInput = useRef(null);
  const { data: movies, status, retry } = useFetch(getMovies);
  const Heading = standalone ? "h1" : "h2";
  const categories = useMemo(
    () => [defaults.genre, ...new Set(movies?.flatMap((movie) => movie.genres))],
    [movies],
  );
  const search = params.get("search") ?? defaults.search;
  const selectedGenre = params.get("genre");
  const genre = categories.includes(selectedGenre) ? selectedGenre : defaults.genre;
  const selectedSort = params.get("sort");
  const sort = sortOptions.some(([value]) => value === selectedSort) ? selectedSort : defaults.sort;
  const visible = useMemo(() => (
    movies ? selectMovies(movies, search, genre, sort) : []
  ), [movies, search, genre, sort]);

  const updateFilter = useCallback((key, value) => {
    const next = new URLSearchParams(params);
    const filters = { search, genre, sort, [key]: value };
    for (const [name, setting] of Object.entries(filters)) {
      if (setting === defaults[name]) next.delete(name);
      else next.set(name, setting);
    }
    if (next.toString() !== params.toString()) {
      setParams(next, { replace: key === "search" });
    }
  }, [params, setParams, search, genre, sort]);

  const handleGenreSelect = useCallback((value) => {
    updateFilter("genre", value);
  }, [updateFilter]);

  return (
    <section className="catalog-section" id="catalog" aria-labelledby="catalog-title">
      <div className="catalog-toolbar">
        <div className="section-heading catalog-header">
          <Heading id="catalog-title">Каталог фильмов</Heading>
          {status === "success" && <p className="catalog-count">Фильмов в каталоге: {movies.length}</p>}
        </div>
        {movies?.length > 0 && (
          <div className="catalog-controls">
            <div className="catalog-search">
              <label className="catalog-control-label" htmlFor="catalog-search">Поиск по названию</label>
              <div className="catalog-search__field">
                <span aria-hidden="true" className="catalog-search__icon" />
                <input
                  ref={searchInput}
                  id="catalog-search"
                  type="search"
                  placeholder="Поиск по названию"
                  value={search}
                  onChange={(event) => updateFilter("search", event.target.value)}
                />
                {search && (
                  <button type="button" className="catalog-search__clear" aria-label="Очистить" onClick={() => {
                    searchInput.current?.focus();
                    updateFilter("search", "");
                  }}><span aria-hidden="true">×</span></button>
                )}
              </div>
            </div>
            <label>
              <span className="catalog-control-label">Сортировка</span>
              <select value={sort} onChange={(event) => updateFilter("sort", event.target.value)}>
                {sortOptions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select>
            </label>
          </div>
        )}
      </div>

      {status === "loading" && <MovieNotice loading>Загружаем фильмы…</MovieNotice>}
      {status === "error" && <MovieNotice retry={retry}>Не удалось загрузить каталог.</MovieNotice>}
      {status === "success" && movies.length === 0 && <MovieNotice>Каталог пока пуст.</MovieNotice>}

      {movies?.length > 0 && (
        <>
          <CategoryFilter categories={categories} activeCategory={genre} onSelect={handleGenreSelect} />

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
            <Link className="btn btn--primary" to={`/movie/${encodeURIComponent(previewMovie.id)}`}>Страница фильма</Link>
            <Modal.Close>Закрыть</Modal.Close>
          </Modal.Footer>
        </Modal>
      )}
    </section>
  );
}

MovieCatalog.propTypes = { standalone: PropTypes.bool };
