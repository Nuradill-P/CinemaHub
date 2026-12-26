import assert from "node:assert/strict";
import { test } from "node:test";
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
  assert.deepEqual(Object.keys(errors).sort(), ["confirmation", "email", "name", "password", "terms"]);
});

test("имя должно содержать два символа без учёта внешних пробелов, email должен иметь корректный формат", () => {
  assert.ok(validateRegistration({ ...validForm, name: " Я " }).name);
  for (const email of ["viewer", "viewer@example", "viewer@.com", "viewer..name@example.com"]) {
    assert.ok(validateRegistration({ ...validForm, email }).email, email);
  }
  assert.deepEqual(validateRegistration({ ...validForm, name: " Яя ", email: " viewer+demo@example.com " }), {});
});

test("пароль должен содержать минимум восемь символов, букву и цифру", () => {
  for (const password of ["Demo123", "OnlyText", "12345678"]) {
    assert.ok(validateRegistration({ ...validForm, password, confirmation: password }).password);
  }
  assert.deepEqual(validateRegistration(validForm), {});
});

test("подтверждение совпадает с паролем, согласие проверяется отдельно", () => {
  assert.deepEqual(
    Object.keys(validateRegistration({ ...validForm, confirmation: "Демо2027", terms: false })).sort(),
    ["confirmation", "terms"],
  );
});
