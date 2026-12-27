// @vitest-environment jsdom

import "./setup-dom.js";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import { renderApp } from "./renderApp";

const film = { id: "totoro", title: "My Neighbor Totoro" };

test("кнопка темы учитывает системную тему и восстанавливает ручной выбор", async () => {
  vi.stubGlobal("matchMedia", () => ({ matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn() }));
  const user = userEvent.setup();
  const { unmount } = renderApp("/unknown-page");
  const button = screen.getByRole("button", { name: "Тёмная тема", pressed: true });
  expect(document.documentElement.dataset.theme).toBe("dark");
  await user.click(button);
  expect(button).toHaveAttribute("aria-pressed", "false");
  expect(document.documentElement.dataset.theme).toBe("light");
  expect(JSON.parse(localStorage.getItem("cinemahub-theme"))).toBe("light");
  unmount();
  renderApp("/unknown-page");
  const restored = screen.getByRole("button", { name: "Тёмная тема", pressed: false });
  expect(document.documentElement.dataset.theme).toBe("light");
  restored.focus();
  await user.keyboard("{Enter}");
  expect(restored).toHaveAttribute("aria-pressed", "true");
  expect(document.documentElement.dataset.theme).toBe("dark");
});

function expectFavoriteCount(count) {
  const link = screen.getByRole("link", { name: "Избранное" });
  expect(link).toHaveAccessibleDescription(`Количество избранных фильмов: ${count}`);
  expect(link.querySelector(".site-nav__count")).toHaveTextContent(new RegExp(`^${count}$`));
}

test("каталог показывает текстовый статус и декоративный спиннер до ответа API", async () => {
  let respond;
  vi.mocked(fetch).mockReturnValueOnce(new Promise((resolve) => {
    respond = resolve;
  }));
  renderApp("/movies");
  const status = screen.getByRole("status");
  expect(status).toHaveTextContent("Загружаем фильмы…");
  expect(status.querySelector(".movie-notice__spinner")).toHaveAttribute("aria-hidden", "true");
  respond(Response.json([film]));
  await screen.findByRole("heading", { name: "Мой сосед Тоторо" });
  expect(status).not.toBeInTheDocument();
});

test("счётчик обновляется при добавлении в каталоге и удалении в избранном", async () => {
  vi.mocked(fetch).mockResolvedValueOnce(Response.json([film]));
  const user = userEvent.setup();
  renderApp("/movies");
  expectFavoriteCount(0);
  await user.click(await screen.findByRole("button", { name: "Избранное: Мой сосед Тоторо" }));
  expectFavoriteCount(1);
  await user.click(screen.getByRole("link", { name: "Избранное" }));
  const remove = await screen.findByRole("button", { name: "Избранное: Мой сосед Тоторо", pressed: true });
  expectFavoriteCount(1);
  await user.click(remove);
  expectFavoriteCount(0);
});

test("счётчик читает сохранённое избранное после повторного запуска приложения", async () => {
  vi.mocked(fetch).mockResolvedValueOnce(Response.json([film]));
  const user = userEvent.setup();
  const first = renderApp("/movies");
  await user.click(await screen.findByRole("button", { name: "Избранное: Мой сосед Тоторо" }));
  first.unmount();
  renderApp("/favorites");
  await screen.findByRole("heading", { name: "Мой сосед Тоторо" });
  expectFavoriteCount(1);
  expect(fetch).toHaveBeenCalledOnce();
});
