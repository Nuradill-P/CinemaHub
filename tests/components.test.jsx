// @vitest-environment jsdom

import "./setup-dom.js";
import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { expect, test, vi } from "vitest";
import { renderApp } from "./renderApp";
import MovieCard from "../src/components/MovieCard.jsx";
import MovieCatalog from "../src/components/MovieCatalog.jsx";
import { FavoritesProvider } from "../src/context/FavoritesContext.jsx";

test("карточка показывает данные фильма, ссылку и кнопку избранного", () => {
  const movie = {
    id: "totoro",
    title: "Мой сосед Тоторо",
    year: 1988,
    genres: ["Семейный"],
    rating: 4.8,
    imageUrl: "/test-posters/totoro.webp",
  };

  render(
    <FavoritesProvider>
      <MemoryRouter>
        <MovieCard movie={movie} />
      </MemoryRouter>
    </FavoritesProvider>,
  );

  expect(screen.getByRole("heading", { name: movie.title })).toBeVisible();
  expect(screen.getByText("1988")).toBeVisible();
  expect(screen.getByText("Семейный")).toBeVisible();
  expect(screen.getByText("4.8")).toBeVisible();
  expect(screen.getByRole("img", { name: "Постер фильма «Мой сосед Тоторо»" }))
    .toHaveAttribute("src", movie.imageUrl);
  expect(screen.getByRole("link", { name: movie.title })).toHaveAttribute("href", "/movie/totoro");
  expect(screen.getByRole("button", { name: "Избранное: Мой сосед Тоторо", pressed: false }))
    .toBeEnabled();
});

test("каталог показывает сообщение и кнопку повтора после ошибки API", async () => {
  vi.mocked(fetch).mockResolvedValueOnce(new Response(null, { status: 503 }));

  render(
    <FavoritesProvider>
      <MemoryRouter>
        <MovieCatalog standalone />
      </MemoryRouter>
    </FavoritesProvider>,
  );

  expect(screen.getByRole("status")).toHaveTextContent("Загружаем фильмы…");
  expect(await screen.findByText("Не удалось загрузить каталог.")).toBeVisible();
  expect(screen.getByRole("status")).toHaveTextContent("Не удалось загрузить каталог.");
  expect(screen.getByRole("button", { name: "Повторить" })).toBeEnabled();
  expect(fetch).toHaveBeenCalledOnce();
});

test("неизвестный маршрут приложения показывает 404 и ссылку на главную", () => {
  renderApp("/unknown-page");

  const page = within(screen.getByRole("main"));
  expect(page.getByRole("heading", { name: "404. Страница не найдена" })).toBeVisible();
  expect(page.getByRole("link", { name: "На главную" })).toHaveAttribute("href", "/");
});

test("избранное заменяет старое описание русским и сохраняет обновлённую запись", async () => {
  const movie = {
    id: "58611129-2dbc-4a81-a72f-77ddfc1b1b49",
    title: "Мой сосед Тоторо",
    year: 1988,
    description: "The old English synopsis.",
  };
  const untranslated = {
    id: "untranslated-fixture",
    title: "Другой фильм",
    description: "An English synopsis for a film without a Russian entry.",
  };
  localStorage.setItem("cinemahub-favorites", JSON.stringify([movie, untranslated]));

  renderApp("/favorites");

  const russian = await screen.findByText(/добродушным лесным духом Тоторо/);
  expect(russian).toHaveAttribute("lang", "ru");
  expect(screen.queryByText(movie.description)).not.toBeInTheDocument();
  expect(screen.getByText(untranslated.description)).toHaveAttribute("lang", "en");
  const saved = JSON.parse(localStorage.getItem("cinemahub-favorites"));
  expect(saved).toHaveLength(2);
  expect(saved[0]).toEqual({ ...movie, description: russian.textContent, descriptionLang: "ru" });
  expect(saved[1]).toEqual({ ...untranslated, descriptionLang: "en" });
  expect(fetch).not.toHaveBeenCalled();
});
