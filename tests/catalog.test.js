import assert from "node:assert/strict";
import { test } from "node:test";
import { getMovie, getMovies } from "../src/api/movies.js";
import selectMovies from "../src/catalog/selectMovies.js";

const films = [
  { id: "1", title: "Шёпот сердца", originalTitle: "Whisper of the Heart", genres: ["Драма"], year: 1995, rating: 4.55 },
  { id: "2", title: "Порко Россо", originalTitle: "Porco Rosso", genres: ["Приключения"], year: 1992, rating: 4.7 },
  { id: "3", title: "Другой фильм", genres: ["Драма"], year: null, rating: null },
];

test("поиск на русском и английском и фильтр жанров используют один список", () => {
  assert.deepEqual(selectMovies(films, "  шепот ", "Драма", "year-asc"), [films[0]]);
  assert.deepEqual(selectMovies(films, "WHISPER", "Все", "year-asc"), [films[0]]);
  assert.deepEqual(selectMovies(films, "whisper", "Приключения", "year-asc"), []);
});

test("сортировка оставляет неизвестные значения в конце и сохраняет порядок исходного списка", () => {
  assert.deepEqual(selectMovies(films, "", "Все", "rating-desc").map((film) => film.id), ["2", "1", "3"]);
  assert.deepEqual(selectMovies(films, "", "Все", "year-desc").map((film) => film.id), ["1", "2", "3"]);
  assert.deepEqual(selectMovies(films, "", "Все", "year-asc").map((film) => film.id), ["2", "1", "3"]);
  assert.deepEqual(films.map((film) => film.id), ["1", "2", "3"]);
});

test("API приводит фильм к формату каталога и передаёт сигнал отмены", async ({ mock }) => {
  const { signal } = new AbortController();
  const request = mock.method(globalThis, "fetch", async () => new Response(JSON.stringify([
    { id: "1", title: "Spirited Away", release_date: "2001", rt_score: "97" },
    { id: "2", title: "Other" },
  ])));
  const [first, second] = await getMovies({ signal });
  assert.equal(request.mock.calls[0].arguments[1].signal, signal);
  assert.equal(first.title, "Унесённые призраками");
  assert.deepEqual(first.genres, ["Фэнтези", "Приключения"]);
  assert.equal(first.year, 2001);
  assert.equal(first.rating, 4.85);
  assert.equal(second.imageUrl, "");
  assert.equal(second.year, null);
});

test("неизвестный фильм даёт пустой результат, а сбой API остаётся ошибкой", async ({ mock }) => {
  mock.method(globalThis, "fetch", async (url) => new Response(null, {
    status: url.endsWith("/missing") ? 404 : 503,
  }));
  assert.equal(await getMovie({ id: "missing" }), null);
  await assert.rejects(getMovie({ id: "available" }), { status: 503 });
  await assert.rejects(getMovies({}), { status: 503 });
});
