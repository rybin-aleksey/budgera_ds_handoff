import { JSDOM } from "jsdom";
import { createServer } from "vite";
import assert from "node:assert/strict";
const { window } = new JSDOM('<div id="root"></div>', {
  url: "http://localhost/operations/all",
});
const { document, location, history } = window;
Object.assign(globalThis, {
  window,
  document,
  location,
  history,
  IS_REACT_ACT_ENVIRONMENT: true,
});
const { createRoot } = await import("react-dom/client");
const { act, createElement } = await import("react");
const server = await createServer({
  server: { middlewareMode: true, hmr: false },
  appType: "custom",
  optimizeDeps: { noDiscovery: true },
});
const root = createRoot(document.querySelector("#root"));
try {
  const { Operations } = await server.ssrLoadModule(
    "/src/screens/operations/Operations.tsx",
  );
  const render = (id) =>
    act(async () => {
      root.render(createElement(Operations, { key: id, id }));
    });
  const click = (text) =>
    act(async () => {
      const b = [...document.querySelectorAll("button")].find(
        (b) => b.textContent.trim() === text,
      );
      assert(b, text);
      b.click();
    });
  const input = (name, value) =>
    act(async () => {
      const el = document.querySelector('input[aria-label="' + name + '"]');
      assert(el, name);
      Object.getOwnPropertyDescriptor(
        window.HTMLInputElement.prototype,
        "value",
      ).set.call(el, String(value));
      el.dispatchEvent(new window.Event("input", { bubbles: true }));
    });

  const hit = (selector) =>
    act(async () => {
      const el = document.querySelector(selector);
      assert(el, selector);
      el.click();
    });
  const at = (id) => assert.equal(location.pathname, "/operations/" + id);
  await render("all");
  await click("Не проверены");
  at("pending");
  await hit(".records button.bg-row");
  at("uncategorized");
  await click("Добавить категорию");
  at("categories");
  await input("Найти категорию", "прод");
  await hit(".options .cat17");
  at("categorized");
  await click("Сохранить");
  at("all");
  await hit(".records button.bg-row");
  at("categorized");
  await click("Разделить по категориям");
  at("split");
  await click("Назначить остаток");
  at("allocated");
  await hit('[aria-label="Назад"]');
  at("details");
  await click("Разделить по категориям");
  await click("Назначить остаток");
  await click("Сохранить");
  at("all");
  assert(
    document.querySelector(".records").textContent.includes("Продукты, Проезд"),
  );
  await hit(".records .bg-mark");
  at("selection");
  await hit(".multiple footer [role=button]");
  at("bulk");
  await click("Добавить категорию");
  at("preview");
  await click("Добавить к 3 операциям");
  at("partial");
  await click("Повторить для 1 операции");
  at("all");
  await hit('[aria-label="Выбрать операции"]');
  at("selection");
  await hit('[aria-label="Снять выделение"]');
  at("all");
  await hit('img[alt="Фильтр"]');
  at("empty");
  await click("Сбросить даты и счета");
  at("all");
  await render("sync-error");
  await click("Обновить счёт");
  at("all");
  console.log("Operation interaction checks passed");
} finally {
  await act(async () => root.unmount());
  await server.close();
  window.close();
}
