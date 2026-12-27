import { JSDOM } from "jsdom";
import { createServer } from "vite";
import assert from "node:assert/strict";
const { window } = new JSDOM('<div id="root"></div>', {
  url: "http://localhost/plans/all",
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
  const { Plans } = await server.ssrLoadModule("/src/screens/plans/Plans.tsx");
  const render = (id) =>
    act(async () => {
      root.render(createElement(Plans, { key: id, id }));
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
  await render("all");
  await input("Продукты — план", 17000);
  await input("Продукты — факт", 18000);
  assert.match(document.querySelector(".e1 .money").textContent, /-1 000/);
  await click("Продукты");
  await click("Редактировать");
  await input("Сумма переноса", 3000);
  assert(document.querySelector(".limit-edit .primary").disabled);
  await input("Сумма переноса", 1000);
  await click("Перенести 1 000 ₽");
  await click("Сохранить");
  await act(async () => new Promise((r) => setTimeout(r, 330)));
  assert.equal(location.pathname, "/plans/saved");
  assert.equal(document.querySelector(".e1 input").value, "18 000");
  await render("attention");
  await click("Кафе и рестораны");
  await click("Редактировать");
  await click("Изменить лимит");
  await input("Новый лимит", 10000);
  await click("С этого периода");
  assert.equal(location.pathname, "/plans/cafe-updated");
  await input("Лимит", 0);
  assert(document.querySelector(".plan-settings .primary").disabled);
  await input("Лимит", 9999);
  assert(!document.querySelector(".plan-settings .primary").disabled);
  await render("cafe-over");
  await click("Редактировать");
  await click("Перенести 500 ₽");
  await click("Все планы");
  await click("Кафе и рестораны");
  await click("Редактировать");
  assert.match(
    document.querySelector(".limit-edit").textContent,
    /Доступно 2 500/,
  );
  await click("Отмена");
  await click("Все планы");
  await act(async () => document.querySelector(".trend").click());
  assert.equal(location.pathname, "/plans/period");
  await act(async () => document.querySelector(".trend").click());
  assert.equal(location.pathname, "/plans/all");
  await render("conflict");
  await click("Оставить 9 000 ₽");
  assert.equal(location.pathname, "/plans/saved");
  await render("error");
  await click("Проверить статус");
  assert.equal(location.pathname, "/plans/saved");
  console.log("Plan interaction checks passed");
} finally {
  await act(async () => root.unmount());
  await server.close();
  window.close();
}
