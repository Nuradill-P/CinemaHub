import { expect, test } from "vitest";
import validateRegistration from "../src/components/validateRegistration.js";

const validForm = {
  name: "Зритель",
  email: "viewer@example.com",
  password: "Демо2026",
  confirmation: "Демо2026",
  terms: true,
};

test("все пять полей обязательны", () => {
  const errors = validateRegistration({ name: "", email: "", password: "", confirmation: "", terms: false });
  expect(Object.keys(errors).sort()).toEqual(["confirmation", "email", "name", "password", "terms"]);
});

test("имя должно содержать два символа без учёта внешних пробелов, email должен иметь корректный формат", () => {
  expect(validateRegistration({ ...validForm, name: " Я " }).name).toBeTruthy();
  for (const email of ["viewer", "viewer@example", "viewer@.com", "viewer..name@example.com"]) {
    expect(validateRegistration({ ...validForm, email }).email, email).toBeTruthy();
  }
  expect(validateRegistration({ ...validForm, name: " Яя ", email: " viewer+demo@example.com " })).toEqual({});
});

test("пароль должен содержать минимум восемь символов, букву и цифру", () => {
  for (const password of ["Demo123", "OnlyText", "12345678"]) {
    expect(validateRegistration({ ...validForm, password, confirmation: password }).password).toBeTruthy();
  }
  expect(validateRegistration(validForm)).toEqual({});
});

test("подтверждение совпадает с паролем, согласие проверяется отдельно", () => {
  const errors = validateRegistration({ ...validForm, confirmation: "Демо2027", terms: false });
  expect(Object.keys(errors).sort()).toEqual(["confirmation", "terms"]);
});
