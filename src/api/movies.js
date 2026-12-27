import movieDescriptions from "./movieDescriptions.js";

const filmsUrl = "https://ghibliapi.vercel.app/films";

// Названия для русскоязычного поиска и жанровые метки каталога.
const catalogLabels = {
  "Castle in the Sky": ["Небесный замок Лапута", "Фэнтези", "Приключения"],
  "Grave of the Fireflies": ["Могила светлячков", "Драма", "Военный"],
  "My Neighbor Totoro": ["Мой сосед Тоторо", "Семейный", "Фэнтези"],
  "Kiki's Delivery Service": ["Ведьмина служба доставки", "Фэнтези", "Семейный"],
  "Only Yesterday": ["Ещё вчера", "Драма"],
  "Porco Rosso": ["Порко Россо", "Приключения", "Фэнтези"],
  "Pom Poko": ["Война тануки в периоды Хэйсэй и Помпоко", "Фэнтези", "Комедия"],
  "Whisper of the Heart": ["Шёпот сердца", "Драма", "Романтика"],
  "Princess Mononoke": ["Принцесса Мононоке", "Фэнтези", "Приключения"],
  "My Neighbors the Yamadas": ["Мои соседи Ямада", "Комедия", "Семейный"],
  "Spirited Away": ["Унесённые призраками", "Фэнтези", "Приключения"],
  "The Cat Returns": ["Возвращение кота", "Фэнтези", "Приключения"],
  "Howl's Moving Castle": ["Ходячий замок", "Фэнтези", "Романтика"],
  "Tales from Earthsea": ["Сказания Земноморья", "Фэнтези", "Приключения"],
  Ponyo: ["Рыбка Поньо на утёсе", "Семейный", "Фэнтези"],
  Arrietty: ["Ариэтти из страны лилипутов", "Семейный", "Фэнтези"],
  "From Up on Poppy Hill": ["Со склонов Кокурико", "Драма", "Романтика"],
  "The Wind Rises": ["Ветер крепчает", "Драма", "Романтика"],
  "The Tale of the Princess Kaguya": ["Сказание о принцессе Кагуя", "Драма", "Фэнтези"],
  "When Marnie Was There": ["Воспоминания о Марни", "Драма", "Фэнтези"],
  "The Red Turtle": ["Красная черепаха", "Драма", "Приключения"],
  "Earwig and the Witch": ["Ая и ведьма", "Фэнтези", "Семейный"],
};

function asNumber(value) {
  if (value == null || value === "") return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

export function localizeMovieDescription(movie) {
  const russianDescription = movieDescriptions.get(movie.id);

  return {
    ...movie,
    description: russianDescription ?? movie.description ?? "",
    descriptionLang: russianDescription ? "ru" : movie.descriptionLang ?? "en",
  };
}

function readMovie(film) {
  if (!film || typeof film.id !== "string" || !film.id) return null;

  const [title, ...genres] = Object.hasOwn(catalogLabels, film.title)
    ? catalogLabels[film.title]
    : [film.title || "Фильм без названия", "Анимация"];
  const score = asNumber(film.rt_score);

  return localizeMovieDescription({
    id: film.id,
    title,
    originalTitle: film.title || "",
    genres,
    description: film.description,
    imageUrl: film.image || "",
    bannerUrl: film.movie_banner || "",
    year: asNumber(film.release_date),
    rating: score !== null && score >= 0 && score <= 100 ? score / 20 : null,
    director: film.director || "",
    duration: asNumber(film.running_time),
  });
}

async function request(url, signal) {
  const response = await fetch(url, { signal });
  if (!response.ok) {
    const error = new Error(`HTTP ${response.status}`);
    error.status = response.status;
    throw error;
  }
  return response.json();
}

export async function getMovies({ signal }) {
  const films = await request(filmsUrl, signal);
  if (!Array.isArray(films)) throw new Error("Неожиданный ответ каталога");
  return films.map(readMovie).filter(Boolean);
}

export async function getMovie({ id, signal }) {
  try {
    const film = await request(`${filmsUrl}/${encodeURIComponent(id)}`, signal);
    return readMovie(film);
  } catch (error) {
    if (error.status === 404) return null;
    throw error;
  }
}
