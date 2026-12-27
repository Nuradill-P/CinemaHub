// @vitest-environment jsdom

import "./setup-dom.js";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import { renderApp } from "./renderApp";

const sessionKey = "cinemahub-demo-user";
const session = JSON.stringify({ name: "Зритель" });

async function register() {
  const user = userEvent.setup();
  await user.type(await screen.findByLabelText("Имя пользователя"), "Зритель");
  await user.type(screen.getByLabelText("Электронная почта"), "demo@example.org");
  await user.type(screen.getByLabelText("Пароль"), "Demo2026");
  await user.type(screen.getByLabelText("Подтверждение пароля"), "Demo2026");
  await user.click(screen.getByRole("checkbox"));
  await user.click(screen.getByRole("button", { name: "Зарегистрироваться" }));
  await screen.findByRole("heading", { name: "Профиль" });
}

test("гость перенаправляется с профиля на регистрацию с заменой адреса", async () => {
  const { route } = renderApp("/profile");
  await screen.findByRole("heading", { name: "Создать аккаунт" });
  expect(route.location.pathname).toBe("/register");
  expect(route.action).toBe("REPLACE");
  expect(screen.queryByRole("button", { name: "Выйти" })).not.toBeInTheDocument();
});

test("форма создаёт сессию и возвращает на исходный адрес профиля", async () => {
  const { route } = renderApp("/profile?source=demo#info");
  await register();
  expect(route.location).toMatchObject({ pathname: "/profile", search: "?source=demo", hash: "#info" });
  expect(screen.getByRole("status")).toHaveTextContent("Демонстрационная форма успешно заполнена.");
  expect(screen.getByText("Зритель")).toBeVisible();
  expect(localStorage.getItem(sessionKey)).toBe(session);
});

test("прямая регистрация открывает профиль без записи пароля и email", async () => {
  const writes = vi.spyOn(Storage.prototype, "setItem");
  const { route } = renderApp("/register");
  await register();
  expect(route.location.pathname).toBe("/profile");
  expect(screen.getByText("Электронная почта: demo@example.org")).toBeVisible();
  expect(JSON.stringify(writes.mock.calls)).not.toMatch(/Demo2026|demo@example.org|password|confirmation/);
  expect(localStorage.getItem(sessionKey)).toBe(session);
  expect(fetch).not.toHaveBeenCalled();
});

test("пользователь открывает профиль со счётчиком и ссылкой на избранное", () => {
  localStorage.setItem(sessionKey, session);
  localStorage.setItem("cinemahub-favorites", JSON.stringify([{ id: "1", title: "Фильм" }]));
  renderApp("/profile");
  expect(screen.getByRole("link", { name: "Профиль" })).toHaveAttribute("href", "/profile");
  expect(screen.getByText("Фильмов в избранном: 1")).toBeVisible();
  expect(screen.getByRole("link", { name: "Открыть избранное" })).toHaveAttribute("href", "/favorites");
});

test("после повторного запуска приложения сессия восстанавливается", async () => {
  const { unmount } = renderApp("/register");
  await register();
  unmount();
  renderApp("/profile");
  expect(screen.getByText("Зритель")).toBeVisible();
  expect(screen.getByText("Электронная почта: недоступна после перезагрузки")).toBeVisible();
  expect(screen.getByRole("button", { name: "Выйти" })).toBeEnabled();
});

test("выход удаляет сессию и возвращает гостя на главную", async () => {
  const user = userEvent.setup();
  vi.mocked(fetch).mockResolvedValue(Response.json([]));
  localStorage.setItem(sessionKey, session);
  const { route } = renderApp("/profile");
  await user.click(screen.getByRole("button", { name: "Выйти" }));
  expect(route.location.pathname).toBe("/");
  expect(localStorage.getItem(sessionKey)).toBeNull();
  const profile = screen.getByRole("link", { name: "Профиль" });
  expect(profile).toHaveAttribute("href", "/profile");
  await user.click(profile);
  await screen.findByRole("heading", { name: "Создать аккаунт" });
  expect(route.location.pathname).toBe("/register");
});
