import { expect, test } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Modal from "../src/components/Modal.jsx";

test("части Modal связывают каждый диалог с его заголовком и состоянием", () => {
  const dialog = (title, isOpen) => createElement(
    Modal,
    { isOpen, onClose() {} },
    createElement(Modal.Header, null, title),
    createElement(Modal.Body, null, "Содержимое"),
    createElement(Modal.Footer, null, createElement(Modal.Close, null, "Закрыть")),
  );
  const markup = renderToStaticMarkup(createElement("main", null, dialog("Первый", true), dialog("Второй", false)));
  const labels = [...markup.matchAll(/<dialog[^>]+aria-labelledby="([^"]+)"/g)].map((match) => match[1]);

  expect(labels).toHaveLength(2);
  expect(labels[0]).not.toBe(labels[1]);
  expect(markup).toContain(`<h2 id="${labels[0]}">Первый</h2>`);
  expect(markup).toContain(`<h2 id="${labels[1]}">Второй</h2>`);
  expect(markup).toMatch(/role="dialog" aria-modal="true"/);
  expect(markup).toMatch(/class="modal__body">Содержимое/);
  expect(markup).toMatch(/<footer[^>]+><button type="button" class="filter">Закрыть/);
  expect(markup).toMatch(/<footer[^>]+><button type="button" class="filter" disabled="">Закрыть/);
});
