import { afterEach, expect, test, vi } from "vitest";
import { getMovie, getMovies } from "../src/api/movies.js";
import selectMovies from "../src/catalog/selectMovies.js";

const films = [
  { id: "1", title: "Шёпот сердца", originalTitle: "Whisper of the Heart", genres: ["Драма"], year: 1995, rating: 4.55 },
  { id: "2", title: "Порко Россо", originalTitle: "Porco Rosso", genres: ["Приключения"], year: 1992, rating: 4.7 },
  { id: "3", title: "Другой фильм", genres: ["Драма"], year: null, rating: null },
];

afterEach(() => {
  vi.restoreAllMocks();
});

test("поиск на русском и английском и фильтр жанров используют один список", () => {
  expect(selectMovies(films, "  шепот ", "Драма", "year-asc")).toEqual([films[0]]);
  expect(selectMovies(films, "WHISPER", "Все", "year-asc")).toEqual([films[0]]);
  expect(selectMovies(films, "whisper", "Приключения", "year-asc")).toEqual([]);
});

test("сортировка оставляет неизвестные значения в конце и сохраняет порядок исходного списка", () => {
  expect(selectMovies(films, "", "Все", "rating-desc").map((film) => film.id)).toEqual(["2", "1", "3"]);
  expect(selectMovies(films, "", "Все", "year-desc").map((film) => film.id)).toEqual(["1", "2", "3"]);
  expect(selectMovies(films, "", "Все", "year-asc").map((film) => film.id)).toEqual(["2", "1", "3"]);
  expect(films.map((film) => film.id)).toEqual(["1", "2", "3"]);
});

test("API приводит фильм к формату каталога и передаёт сигнал отмены", async () => {
  const { signal } = new AbortController();
  const request = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response(JSON.stringify([
    { id: "1", title: "Spirited Away", release_date: "2001", rt_score: "97" },
    { id: "2", title: "Other" },
  ])));
  const [first, second] = await getMovies({ signal });
  expect(request.mock.calls[0][1].signal).toBe(signal);
  expect(first.title).toBe("Унесённые призраками");
  expect(first.genres).toEqual(["Фэнтези", "Приключения"]);
  expect(first.year).toBe(2001);
  expect(first.rating).toBe(4.85);
  expect(second.imageUrl).toBe("");
  expect(second.year).toBeNull();
});

test("неизвестный фильм даёт пустой результат, а сбой API остаётся ошибкой", async () => {
  vi.spyOn(globalThis, "fetch").mockImplementation(async (url) => new Response(null, {
    status: url.endsWith("/missing") ? 404 : 503,
  }));
  await expect(getMovie({ id: "missing" })).resolves.toBeNull();
  await expect(getMovie({ id: "available" })).rejects.toMatchObject({ status: 503 });
  await expect(getMovies({})).rejects.toMatchObject({ status: 503 });
});
