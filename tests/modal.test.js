import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";

test("части Modal связывают каждый диалог с его заголовком и состоянием", async (t) => {
  const vite = await createServer({
    configFile: false,
    esbuild: { jsx: "automatic" },
    optimizeDeps: { noDiscovery: true },
    server: { middlewareMode: true, hmr: false, watch: null },
  });
  t.after(() => vite.close());

  const { default: Modal } = await vite.ssrLoadModule("/src/components/Modal.jsx");
  const dialog = (title, isOpen) => createElement(
    Modal,
    { isOpen, onClose() {} },
    createElement(Modal.Header, null, title),
    createElement(Modal.Body, null, "Содержимое"),
    createElement(Modal.Footer, null, createElement(Modal.Close, null, "Закрыть")),
  );
  const markup = renderToStaticMarkup(createElement("main", null, dialog("Первый", true), dialog("Второй", false)));
  const labels = [...markup.matchAll(/<dialog[^>]+aria-labelledby="([^"]+)"/g)].map((match) => match[1]);

  assert.equal(labels.length, 2);
  assert.notEqual(labels[0], labels[1]);
  assert.ok(markup.includes(`<h2 id="${labels[0]}">Первый</h2>`));
  assert.ok(markup.includes(`<h2 id="${labels[1]}">Второй</h2>`));
  assert.match(markup, /role="dialog" aria-modal="true"/);
  assert.match(markup, /class="trailer-dialog__body">Содержимое/);
  assert.match(markup, /<footer[^>]+><button type="button" class="filter">Закрыть/);
  assert.match(markup, /<footer[^>]+><button type="button" class="filter" disabled="">Закрыть/);
});
