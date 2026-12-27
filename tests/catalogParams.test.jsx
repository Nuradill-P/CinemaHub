// @vitest-environment jsdom

import "./setup-dom.js";
import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import { renderApp } from "./renderApp";

async function openCatalog(path = "/movies") {
  vi.mocked(fetch).mockResolvedValueOnce(Response.json([
    { id: "totoro", title: "My Neighbor Totoro", release_date: "1988", rt_score: "93" },
    { id: "porco", title: "Porco Rosso", release_date: "1992", rt_score: "98" },
  ]));
  const { route } = renderApp(path);
  const search = await screen.findByRole("searchbox");
  const sort = screen.getByRole("combobox", { name: "Сортировка" });
  const genres = within(screen.getByRole("group", { name: "Жанр фильма" }));
  const genre = (name) => genres.getByRole("button", { name });
  const params = () => new URLSearchParams(route.location.search);
  return { user: userEvent.setup(), route, params, search, sort, genre };
}

test("поиск на главной заменяет запись истории и фильтрует карточки", async () => {
  const { user, route, params, search } = await openCatalog("/");
  await user.type(search, "Тоторо");
  expect(route.location.pathname).toBe("/");
  expect(route.action).toBe("REPLACE");
  expect(params().get("search")).toBe("Тоторо");
  expect(screen.getAllByRole("article")).toHaveLength(1);
  expect(screen.getByText("Мой сосед Тоторо")).toBeVisible();
  expect(fetch).toHaveBeenCalledOnce();
});

test("выбор жанра сохраняет поиск и добавляет шаг истории", async () => {
  const { user, route, params, genre } = await openCatalog("/movies?search=Totoro");
  await user.click(genre("Ещё"));
  await user.click(genre("Семейный"));
  expect(route.action).toBe("PUSH");
  expect(params().get("genre")).toBe("Семейный");
  expect(params().get("search")).toBe("Totoro");
});

test("меню жанров поддерживает клавиатуру, закрытие снаружи и активную подпись", async () => {
  const { user, params, search, genre } = await openCatalog();
  const more = genre("Ещё");
  expect(screen.queryByRole("button", { name: "Семейный" })).not.toBeInTheDocument();
  more.focus();
  await user.keyboard("{Enter}");
  expect(more).toHaveAttribute("aria-expanded", "true");
  await user.tab();
  expect(genre("Семейный")).toHaveFocus();
  await user.keyboard("{Escape}");
  expect(more).toHaveFocus();
  expect(more).toHaveAttribute("aria-expanded", "false");
  await user.click(more);
  await user.click(search);
  expect(more).toHaveAttribute("aria-expanded", "false");
  await user.click(more);
  await user.tab();
  await user.keyboard("{Enter}");
  expect(params().get("genre")).toBe("Семейный");
  expect(genre("Семейный")).toHaveAttribute("data-active", "true");
  expect(genre("Семейный")).toHaveAttribute("aria-expanded", "false");
  expect(genre("Семейный")).toHaveFocus();
});

test("изменение сортировки обновляет URL и порядок фильмов", async () => {
  const { user, sort, params } = await openCatalog();
  const first = () => screen.getAllByRole("article")[0];
  expect(first()).toHaveTextContent("Порко Россо");
  await user.selectOptions(sort, "year-asc");
  expect(params().get("sort")).toBe("year-asc");
  expect(first()).toHaveTextContent("Мой сосед Тоторо");
});

test("готовая ссылка восстанавливает английский запрос, жанр и сортировку", async () => {
  const { search, genre, sort } = await openCatalog("/movies?search=Totoro&genre=Фэнтези&sort=year-desc");
  expect(search).toHaveValue("Totoro");
  expect(genre("Фэнтези")).toHaveAttribute("aria-pressed", "true");
  expect(sort).toHaveValue("year-desc");
  expect(screen.getAllByRole("article")).toHaveLength(1);
  expect(screen.getByText("Мой сосед Тоторо")).toBeVisible();
});

test("неизвестные значения заменяются стандартными, сторонние параметры сохраняются", async () => {
  const { user, params, genre, sort } = await openCatalog("/movies?genre=unknown&sort=constructor&ref=test");
  expect(genre("Все")).toHaveAttribute("aria-pressed", "true");
  expect(sort).toHaveValue("rating-desc");
  expect(screen.getAllByRole("article")).toHaveLength(2);
  await user.click(genre("Все"));
  expect(params().toString()).toBe("ref=test");
});

test("возврат к стандартным настройкам удаляет параметры каталога", async () => {
  const { user, route, search, genre, sort } = await openCatalog("/movies?search=Totoro&genre=Семейный&sort=year-asc");
  await user.click(screen.getByRole("button", { name: "Очистить" }));
  expect(search).toHaveFocus();
  expect(search).toHaveValue("");
  await user.click(genre("Все"));
  await user.selectOptions(sort, "rating-desc");
  expect(route.location.search).toBe("");
  expect(screen.getAllByRole("article")).toHaveLength(2);
});
