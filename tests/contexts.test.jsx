// @vitest-environment jsdom

import "./setup-dom.js";
import { act, renderHook } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { FavoritesProvider, useFavorites } from "../src/context/FavoritesContext.jsx";
import { ThemeProvider, useTheme } from "../src/context/ThemeContext.jsx";

test("системная тема реагирует на изменения и снимает подписку при ручном выборе и размонтировании", () => {
  const media = new EventTarget();
  media.matches = false;
  const add = vi.spyOn(media, "addEventListener");
  const remove = vi.spyOn(media, "removeEventListener");
  vi.stubGlobal("matchMedia", () => media);

  const { result, unmount } = renderHook(useTheme, { wrapper: ThemeProvider });
  expect(result.current.theme).toBe("system");
  expect(document.documentElement.dataset.theme).toBe("light");
  media.matches = true;
  act(() => media.dispatchEvent(new Event("change")));
  expect(document.documentElement.dataset.theme).toBe("dark");
  expect(result.current.resolvedTheme).toBe("dark");

  act(() => result.current.setTheme("light"));
  expect(remove).toHaveBeenCalledWith("change", add.mock.calls[0][1]);
  media.dispatchEvent(new Event("change"));
  expect(document.documentElement.dataset.theme).toBe("light");
  act(() => result.current.setTheme("system"));
  unmount();
  expect(remove).toHaveBeenLastCalledWith("change", add.mock.calls[1][1]);
});

test("счётчик учитывает уникальные фильмы, переключение не меняет предыдущий массив", () => {
  const movie = { id: "first", title: "Первый" };
  localStorage.setItem("cinemahub-favorites", JSON.stringify([movie, movie, null]));
  const { result } = renderHook(useFavorites, { wrapper: FavoritesProvider });
  const original = result.current.favorites;
  expect(result.current.favoriteCount).toBe(1);
  const second = { id: "second", title: "Второй" };
  act(() => result.current.toggleFavorite(second));
  expect(result.current.favoriteCount).toBe(2);
  expect(original).toHaveLength(1);
  act(() => result.current.toggleFavorite(movie));
  expect(result.current.favorites).toEqual([second]);
  act(() => result.current.toggleFavorite(second));
  expect(result.current.favoriteCount).toBe(0);
  expect(JSON.parse(localStorage.getItem("cinemahub-favorites"))).toEqual([]);
});
