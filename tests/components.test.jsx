// @vitest-environment jsdom

import "./setup-dom.js";
import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { expect, test, vi } from "vitest";
import App from "../src/App.jsx";
import MovieCard from "../src/components/MovieCard.jsx";
import MovieCatalog from "../src/components/MovieCatalog.jsx";
import { PreferencesProvider } from "../src/context/PreferencesContext.jsx";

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
    <PreferencesProvider>
      <MemoryRouter>
        <MovieCard movie={movie} />
      </MemoryRouter>
    </PreferencesProvider>,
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
    <PreferencesProvider>
      <MemoryRouter>
        <MovieCatalog standalone />
      </MemoryRouter>
    </PreferencesProvider>,
  );

  expect(screen.getByRole("status")).toHaveTextContent("Загружаем фильмы…");
  expect(await screen.findByText("Не удалось загрузить каталог.")).toBeVisible();
  expect(screen.getByRole("status")).toHaveTextContent("Не удалось загрузить каталог.");
  expect(screen.getByRole("button", { name: "Повторить" })).toBeEnabled();
  expect(fetch).toHaveBeenCalledOnce();
});

test("неизвестный маршрут приложения показывает 404 и ссылку на главную", () => {
  render(
    <PreferencesProvider>
      <MemoryRouter initialEntries={["/unknown-page"]}>
        <App />
      </MemoryRouter>
    </PreferencesProvider>,
  );

  const page = within(screen.getByRole("main"));
  expect(page.getByRole("heading", { name: "404. Страница не найдена" })).toBeVisible();
  expect(page.getByRole("link", { name: "На главную" })).toHaveAttribute("href", "/");
});
