import { JSDOM } from "jsdom";
import { createServer } from "vite";
import { globSync, readFileSync } from "node:fs";
import { strict as assert } from "node:assert";
import { createElement } from "react";
const dom = new JSDOM(
  "<!doctype html><html><head></head><body></body></html>",
  { url: "http://localhost/" },
);
for (const k of [
  "window",
  "document",
  "HTMLElement",
  "Node",
  "getComputedStyle",
  "MutationObserver",
  "Element",
  "HTMLInputElement",
])
  globalThis[k] = dom.window[k];
const { render, cleanup, screen } = await import("@testing-library/react");
const { default: userEvent } = await import("@testing-library/user-event");
const user = userEvent.setup();
const server = await createServer({
  server: { middlewareMode: true, hmr: false },
  appType: "custom",
  optimizeDeps: { noDiscovery: true },
});
try {
  const samples = {};
  let count = 0;
  for (const path of globSync("src/**/*.stories.tsx")) {
    const m = await server.ssrLoadModule("/" + path.replaceAll("\\", "/"));
    const meta = m.default;
    for (const [key, s] of Object.entries(m)) {
      if (key === "default") continue;
      const story = () =>
        render(
          createElement(s.render ?? meta.component, {
            ...meta.args,
            ...s.args,
          }),
        );
      samples[key] = story;
      const view = story();
      assert(view.container.firstElementChild, path + " " + key);
      count++;
      cleanup();
    }
  }
  console.log(count, "stories rendered");
  samples.Distribution();
  const button = (name) => screen.getByRole("button", { name });
  assert(button("Сохранить").disabled);
  await user.click(button("Назначить остаток"));
  await user.click(button("Сохранить"));
  screen.getByText("Сохранено");
  cleanup();
  samples.Review();
  await user.click(button(/Без категории/));
  await user.click(button(/Изменить категории/));
  await user.click(button("Сохранить"));
  screen.getByText("Продукты");
  cleanup();
  samples.Manage();
  await user.click(screen.getByRole("switch"));
  await user.click(button(/Кафе и рестораны/));
  await user.click(button("Перенести"));
  screen.getByText("Перерасхода нет");
  assert.match(
    screen.getByText(/Доступно для переноса/).textContent,
    /2\s?000/,
  );
  await user.click(screen.getByRole("switch"));
  await user.click(button(/Кафе и рестораны/));
  await user.clear(screen.getByRole("spinbutton"));
  await user.type(screen.getByRole("spinbutton"), "2100");
  assert(button("Перенести").disabled);
  cleanup();
  samples.Create();
  await user.click(screen.getByRole("switch"));
  await user.clear(screen.getByRole("spinbutton"));
  assert(button("Сохранить").disabled);
  await user.type(screen.getByRole("spinbutton"), "9000");
  await user.click(button("Сохранить"));
  screen.getByText(/Лимит установлен/);
  cleanup();
  samples.ModalDemo();
  await user.click(button("Открыть диалог"));
  await user.click(button("Закрыть"));
  assert(!screen.queryByRole("dialog"));
  cleanup();
  samples.SectionsDemo();
  await user.click(button("Планы"));
  await user.click(button("Поступления"));
  screen.getByText("Поступлений нет");
  cleanup();
  const css = ["tokens/index", "components/ui"]
    .map((p) => readFileSync("src/" + p + ".css", "utf8"))
    .join("\n");
  for (const [, key] of css.matchAll(/var\((--[\w-]+)/g))
    assert(css.includes(key + ":"), key);
  console.log("6 flows passed, CSS variables resolved");
} finally {
  cleanup();
  await server.close();
  dom.window.close();
}
