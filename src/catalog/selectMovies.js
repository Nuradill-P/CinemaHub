function normalizeTitle(value = "") {
  return value.trim().toLocaleLowerCase("ru").replaceAll("ё", "е");
}

export default function selectMovies(movies, search, genre, sort) {
  const query = normalizeTitle(search);
  const matching = movies.filter((movie) =>
    (genre === "Все" || movie.genres.includes(genre)) &&
    [movie.title, movie.originalTitle].some((title) => normalizeTitle(title).includes(query)),
  );

  const [field, direction] = sort.split("-");
  return matching.sort((first, second) => {
    const a = first[field];
    const b = second[field];
    if (a == null && b == null) return 0;
    if (a == null) return 1;
    if (b == null) return -1;
    return direction === "asc" ? a - b : b - a;
  });
}
