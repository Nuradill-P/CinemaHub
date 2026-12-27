// @vitest-environment jsdom

import "./setup-dom.js";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, test, vi } from "vitest";
import { renderApp } from "./renderApp";

afterEach(() => {
  document.title = "";
});

test("главная устанавливает заголовок вкладки", async () => {
  vi.mocked(fetch).mockResolvedValueOnce(Response.json([]));
  renderApp("/");
  await screen.findByText("Каталог пока пуст.");
  await waitFor(() => expect(document.title).toBe("CinemaHub — Главная"));
});

test("заголовок меняется при переходе между главной, каталогом и избранным", async () => {
  const user = userEvent.setup();
  vi.mocked(fetch).mockImplementation(async () => Response.json([]));
  renderApp("/");
  await screen.findByText("Каталог пока пуст.");
  await user.click(screen.getByRole("link", { name: "Фильмы" }));
  await waitFor(() => expect(document.title).toBe("Каталог фильмов — CinemaHub"));
  await user.click(screen.getByRole("link", { name: "Избранное" }));
  await screen.findByRole("heading", { name: "Избранное" });
  await waitFor(() => expect(document.title).toBe("Избранное — CinemaHub"));
  await user.click(screen.getByRole("link", { name: "Главная" }));
  await screen.findByText("Каталог пока пуст.");
  await waitFor(() => expect(document.title).toBe("CinemaHub — Главная"));
});

test("ответ API меняет заголовок загрузки на русское название фильма", async () => {
  let finishRequest;
  vi.mocked(fetch).mockReturnValueOnce(new Promise((resolve) => {
    finishRequest = resolve;
  }));
  renderApp("/movie/totoro");
  await screen.findByText("Загружаем данные фильма…");
  await waitFor(() => expect(document.title).toBe("Загрузка фильма — CinemaHub"));
  finishRequest(Response.json({ id: "totoro", title: "My Neighbor Totoro" }));
  await screen.findByRole("heading", { name: "Мой сосед Тоторо" });
  await waitFor(() => expect(document.title).toBe("Мой сосед Тоторо — CinemaHub"));
});

test.each([
  [404, "Фильм не найден — CinemaHub"],
  [503, "Ошибка загрузки — CinemaHub"],
])("детали фильма обновляют заголовок при HTTP %i", async (status, title) => {
  vi.mocked(fetch).mockResolvedValueOnce(new Response(null, { status }));
  renderApp("/movie/unknown");
  await waitFor(() => expect(document.title).toBe(title));
});

test("неизвестный маршрут устанавливает заголовок страницы 404", () => {
  renderApp("/unknown-page");
  expect(document.title).toBe("Страница не найдена — CinemaHub");
});

test("после перенаправления гостя заголовок соответствует регистрации", async () => {
  const { route } = renderApp("/profile");
  await screen.findByRole("heading", { name: "Создать аккаунт" });
  expect(route.location.pathname).toBe("/register");
  await waitFor(() => expect(document.title).toBe("Регистрация — CinemaHub"));
});

test("пользователь с учебной сессией видит заголовок личного кабинета", () => {
  localStorage.setItem("cinemahub-demo-user", JSON.stringify({ name: "Зритель" }));
  renderApp("/profile");
  expect(document.title).toBe("Личный кабинет — CinemaHub");
});
