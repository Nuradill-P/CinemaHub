// @vitest-environment jsdom

import "./setup-dom.js";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { expect, test, vi } from "vitest";
import { renderApp } from "./renderApp";
import MovieCatalog from "../src/components/MovieCatalog.jsx";
import { AuthProvider } from "../src/context/AuthContext";
import RegisterForm from "../src/components/RegisterForm.jsx";
import { FavoritesProvider } from "../src/context/FavoritesContext.jsx";

const films = [
  { id: "totoro", title: "My Neighbor Totoro", release_date: "1988", rt_score: "93" },
  { id: "kiki", title: "Kiki's Delivery Service", release_date: "1989", rt_score: "98" },
  { id: "porco", title: "Porco Rosso", release_date: "1992", rt_score: "95" },
];

test("пользователь исправляет email, отправляет регистрацию и видит сброшенную форму", async () => {
  const user = userEvent.setup();
  render(
    <MemoryRouter initialEntries={["/register"]}>
      <AuthProvider>
        <RegisterForm />
      </AuthProvider>
    </MemoryRouter>,
  );

  const name = screen.getByRole("textbox", { name: "Имя пользователя" });
  const email = screen.getByRole("textbox", { name: "Электронная почта" });
  const password = screen.getByLabelText("Пароль", { exact: true });
  const confirmation = screen.getByLabelText("Подтверждение пароля", { exact: true });
  const terms = screen.getByRole("checkbox", { name: "Я принимаю условия использования" });
  const submit = screen.getByRole("button", { name: "Зарегистрироваться" });
  const emailError = "Введите корректный адрес электронной почты.";

  expect(submit).toBeDisabled();
  await user.type(email, "viewer@example");
  expect(screen.queryByText(emailError)).not.toBeInTheDocument();
  await user.tab();
  expect(screen.getByRole("alert")).toHaveTextContent(emailError);
  expect(email).toHaveAccessibleDescription(emailError);

  await user.clear(email);
  await user.type(email, "viewer@example.com");
  expect(screen.queryByText(emailError)).not.toBeInTheDocument();
  await user.type(name, "Зритель");
  await user.type(password, "Demo2026");
  await user.type(confirmation, "Demo2026");

  expect(submit).toBeDisabled();
  await user.click(terms);
  expect(submit).toBeEnabled();
  await user.click(submit);

  expect(JSON.parse(localStorage.getItem("cinemahub-demo-user"))).toEqual({ name: "Зритель" });
  expect(name).toHaveValue("");
  expect(email).toHaveValue("");
  expect(password).toHaveValue("");
  expect(confirmation).toHaveValue("");
  expect(terms).not.toBeChecked();
  expect(submit).toBeDisabled();
});

test("пользователь выбирает жанр и восстанавливает полный каталог кнопкой «Все»", async () => {
  const user = userEvent.setup();
  vi.mocked(fetch).mockResolvedValueOnce(Response.json(films));
  render(
    <FavoritesProvider>
      <MemoryRouter>
        <MovieCatalog standalone />
      </MemoryRouter>
    </FavoritesProvider>,
  );

  const titles = ["Мой сосед Тоторо", "Ведьмина служба доставки", "Порко Россо"];
  await screen.findByRole("heading", { name: "Мой сосед Тоторо" });
  expect(screen.getAllByRole("article")).toHaveLength(3);
  for (const title of titles) {
    expect(screen.getByRole("heading", { name: title })).toBeVisible();
  }

  const genres = within(screen.getByRole("group", { name: "Жанр фильма" }));
  await user.click(genres.getByRole("button", { name: "Ещё" }));
  await user.click(genres.getByRole("button", { name: "Семейный" }));
  expect(genres.getByRole("button", { name: "Семейный" })).toHaveAttribute("data-active", "true");
  expect(screen.getAllByRole("article")).toHaveLength(2);
  expect(screen.getByRole("heading", { name: "Мой сосед Тоторо" })).toBeVisible();
  expect(screen.getByRole("heading", { name: "Ведьмина служба доставки" })).toBeVisible();
  expect(screen.queryByRole("heading", { name: "Порко Россо" })).not.toBeInTheDocument();

  await user.click(genres.getByRole("button", { name: "Все" }));
  expect(genres.getByRole("button", { name: "Все", pressed: true })).toBeVisible();
  expect(screen.getAllByRole("article")).toHaveLength(3);
  for (const title of titles) {
    expect(screen.getByRole("heading", { name: title })).toBeVisible();
  }
});

test("пользователь сохраняет фильм из каталога и удаляет его на странице избранного", async () => {
  const user = userEvent.setup();
  vi.mocked(fetch).mockResolvedValueOnce(Response.json(films));
  renderApp("/movies");

  const name = "Избранное: Мой сосед Тоторо";
  const save = await screen.findByRole("button", { name, pressed: false });
  await user.click(save);
  expect(screen.getByRole("button", { name, pressed: true })).toBeVisible();

  await user.click(screen.getByRole("link", { name: "Избранное" }));
  await screen.findByRole("heading", { name: "Избранное", level: 1 });
  const page = within(screen.getByRole("main"));
  expect(page.getByRole("heading", { name: "Мой сосед Тоторо" })).toBeVisible();

  await user.click(page.getByRole("button", { name, pressed: true }));
  expect(page.queryByRole("heading", { name: "Мой сосед Тоторо" })).not.toBeInTheDocument();
  expect(page.getByRole("status")).toHaveTextContent("В избранном пока ничего нет");
});
