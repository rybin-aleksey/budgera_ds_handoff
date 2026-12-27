import { createContext, useContext, useEffect, useState } from "react";
import type { ScreenId } from "../screens/registry";
export const labels = [
  "Доход",
  "Одежда",
  "Мобильный телефон",
  "Налоги, комиссии",
  "Сервисы",
  "Здоровье",
  "Кафе и рестораны",
  "Квартира (дом)",
  "Вода",
  "Газ",
  "Интернет",
  "Электроэнергия",
  "Корректировка",
  "Обучение",
  "Складчина",
  "Отдых и развлечения",
  "Подарки",
  "Продукты",
  "Проезд",
  "Прочее",
  "Добавить",
  "Инвестиции",
  "Без категории",
];
export const format = (n: number) => n.toLocaleString("ru").replace(/\s/g, " ");
export const groups = [
  { amount: 30000, category: 16 },
  { amount: 300, category: 6 },
  { amount: 318, category: 6 },
];
const initialRows = [17, 6, 18, 0, 2, 5].map((category, i) => ({
  category,
  amount: [2348, 1120, 310, 85000, 650, 1890][i],
  reviewed: i >= 4,
  extra: "",
}));
export function useOperations(initial: ScreenId) {
  const [state, set] = useState(() => ({
    id: initial,
    rows: initialRows,
    index: 0,
    category: initial === "categorized" ? 17 : 22,
    amount: initial === "categorized" ? 2348 : 30000,
    origin: "pending" as ScreenId,
    returnTo: "details" as ScreenId,
    replace: false,
    completed: 0,
    message: "",
    parts: initial === "allocated" ? [25000, 5000] : [0, 0],
  }));
  const { id, rows, index, amount, category, parts } = state;
  useEffect(() => {
    if (!location.pathname.startsWith("/operations/")) return;
    history.replaceState({ operation: state }, "");
    const offline = () => {
      if (id === "all" || id === "pending") go("sync-error");
    };
    window.addEventListener("offline", offline);
    const pop = (e: PopStateEvent) => {
      if (e.state?.operation) set(e.state.operation);
    };
    window.addEventListener("popstate", pop);
    return () => {
      window.removeEventListener("popstate", pop);
      window.removeEventListener("offline", offline);
    };
  }, [state]);
  function update(change: Partial<typeof state>) {
    set((s) => ({ ...s, ...change }));
  }
  function go(next: ScreenId, change: Partial<typeof state> = {}) {
    const nextState = { ...state, id: next, message: "", ...change };
    if (id !== next)
      history.pushState({ operation: nextState }, "", "/operations/" + next);
    set(nextState);
  }
  function open(i: number) {
    const r = rows[i],
      unknown = i === 0 && !r.reviewed && id !== "all";
    go(unknown ? "uncategorized" : "categorized", {
      index: i,
      amount: r.amount,
      category: unknown ? 22 : r.category,
      origin: id,
      parts: [0, 0],
    });
  }
  function back() {
    if (id === "categories") go(state.returnTo);
    else if (id === "split" || id === "allocated") go("details");
    else if (id === "bulk" || id === "preview") go("selection");
    else if (id === "details" || id === "uncategorized") go("pending");
    else if (id === "partial") finish(2);
    else go("all");
  }
  function finish(count: number) {
    const rest = rows.slice(0, 6);
    go("all", {
      rows: [
        ...rest,
        ...groups.map((r, i) => ({
          ...r,
          category: i < count && state.replace ? 18 : r.category,
          reviewed: i < count,
          extra: i < count && !state.replace ? ", Проезд" : "",
        })),
      ],
      completed: count,
      message: "Сохранены " + count + " из 3 операций",
    });
  }
  function save() {
    const split = id === "allocated" || id === "split";
    if (split && (!parts.every((n) => n > 0) || parts[0] + parts[1] !== amount))
      return;
    go("all", {
      rows: rows.map((r, i) =>
        i === index
          ? {
              ...r,
              reviewed: true,
              category: split ? 17 : category,
              amount,
              extra: split ? ", Проезд" : "",
            }
          : r,
      ),
      message: "Операция сохранена",
    });
  }
  function distribute() {
    const first = parts[0] || Math.floor((amount * 5) / 6);
    go("allocated", { parts: [first, Math.max(0, amount - first)] });
  }
  return { ...state, go, update, open, save, finish, back, distribute };
}
export const OperationsContext = createContext<ReturnType<
  typeof useOperations
> | null>(null);
export const useFlow = () => useContext(OperationsContext)!;
