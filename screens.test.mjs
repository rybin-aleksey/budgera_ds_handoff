import { createServer } from "vite";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import { strict as assert } from "node:assert";
import { readFileSync, statSync, globSync } from "node:fs";
import { JSDOM } from "jsdom";
const server = await createServer({
  server: { middlewareMode: true, hmr: false },
  appType: "custom",
  optimizeDeps: { noDiscovery: true },
});
try {
  const { screens, planScreens } = await server.ssrLoadModule(
    "/src/screens/registry.ts",
  );
  const { ScreensIndex } = await server.ssrLoadModule(
    "/src/screens/ScreensIndex.tsx",
  );
  const html =
    renderToStaticMarkup(createElement(ScreensIndex)) +
    renderToStaticMarkup(createElement(ScreensIndex, { plans: true }));
  const { window } = new JSDOM(html);
  const links = Array.from(window.document.querySelectorAll("article>a"), (a) =>
    a.getAttribute("href"),
  );
  assert.equal(new Set(links).size, 37);
  const markers = [
    "Всего операций",
    "Не проверены",
    "Добавить категорию",

    "Найти категорию",
    "2 348",
    "Плательщик",
    "Назначить остаток",
    "25 000",
    "Выбраны 3 операции",
    "Добавить к 3 операциям",
    "+ Проезд",
    "Не удалось обновить счёт",
    "Операций не найдено",
    "Сохранены 2 из 3 операций",
    "52 267",
    "19 120",
    "4 600",
    "Обязательные расходы",
    "6 180",
    "Перерасход",
    "Выберите период",
    "33 147",
    "Перенести 500",
    "Только сейчас",
    "запланированные",
    "Введите сумму",
    "Два плана",
    "Сервер не ответил",
    "Перерасход",
    "С 5 по 7",
    "Кафе и рестораны",
    "Перенести 500",
    "С этого периода",
    "8 500",
    "9 000",
    "8 500",
    "9 000",
  ];
  for (const [i, s] of [...screens, ...planScreens].entries()) {
    assert.equal(s.route, links[i]);
    const markup = renderToStaticMarkup(
      createElement(s.component, { id: s.id }),
    );
    assert(!markup.includes("op-drawer") && !markup.includes("drawer-veil"));
    assert(markup.includes(markers[i]), s.route);
    assert(!markup.includes("<a "), s.route);
    if (process.env.CHECK_SERVER) {
      const res = await fetch("http://127.0.0.1:5173" + s.route);
      assert(res.ok);
      assert((await res.text()).includes("/src/screens/entry.tsx"));
    }
  }
  const css = globSync("src/**/*.css")
    .map((f) => readFileSync(f, "utf8"))
    .join("\n");
  const assets = new Set(
    [...(html + css).matchAll(/\/(?:operations|plans)\/[a-z0-9]+\.svg/g)].map(
      (m) => m[0],
    ),
  );
  for (const path of assets) assert(statSync("public" + path).size > 0, path);
  for (const [, k] of css.matchAll(/var\((--[\w-]+)/g))
    assert(css.includes(k + ":"), k);
  console.log(
    links.length,
    "screens rendered;",
    assets.size,
    "SVG references checked",
  );
  window.close();
} finally {
  await server.close();
}
