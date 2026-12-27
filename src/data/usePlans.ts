import { useEffect, useState } from "react";
import { plans } from "../components";
import type { PlanId } from "../screens/plans/registry";
export const fmt = (v: number) => v.toLocaleString("ru-RU").replace(/\s/g, " ");
export const overview = (id: PlanId) =>
  ["no-plan", "setup", "all", "saved", "attention", "period"].includes(id);
export const dialog = (id: PlanId) =>
  id.endsWith("transfer") ||
  id.endsWith("change") ||
  id === "conflict" ||
  id === "error";
type Row = (typeof plans)[number];
type Field = "spent" | "limit";
const config = { recurring: true, notify: false, percent: 80 };
function seed(id: PlanId) {
  const zero = id === "no-plan" || id === "setup";
  const index =
    id.startsWith("groceries") || id === "transfer" || id === "change" ? 1 : 3;
  const limit =
    id === "invalid"
      ? 0
      : id.endsWith("updated")
        ? 9000
        : id.endsWith("transferred")
          ? 8500
          : 8000;
  const spent = ["cafe", "groceries", "invalid", "conflict", "error"].includes(
    id,
  )
    ? 6180
    : 8500;
  const rows = plans.map((p) =>
    zero ? { ...p, limit: 0, spent: 0 } : { ...p },
  );
  if (!overview(id)) rows[index] = { ...rows[index], limit, spent };
  return {
    rows,
    index,
    draft: { limit, spent, ...config },
    entertainment: 4000,
    pending: 0,
    october: 9000,
    settings: plans.map(() => config),
    home: (overview(id) && id !== "period" ? id : "all") as PlanId,
    dirty: false,
  };
}
export function usePlans(initial: PlanId) {
  const [id, setId] = useState(initial);
  const [data, set] = useState(() => seed(initial));
  const { rows, index, draft, home } = data;
  const cafe = index !== 1;
  const detail: PlanId = cafe ? "cafe" : "groceries";
  const over: PlanId = cafe ? "cafe-over" : "groceries-over";
  useEffect(() => {
    const pop = (e: PopStateEvent) => {
      if (e.state?.planId) {
        setId(e.state.planId);
        if (e.state.snapshot) set(e.state.snapshot);
      }
    };
    if (location.pathname === "/plans/" + initial) {
      history.replaceState({ planId: initial }, "");
      window.addEventListener("popstate", pop);
    }
    return () => window.removeEventListener("popstate", pop);
  }, [initial]);
  useEffect(() => {
    if (location.pathname === "/plans/" + id)
      history.replaceState({ planId: id, snapshot: data }, "");
  }, [data, id]);
  function go(next: PlanId, replace = false) {
    if (id === next) return;
    history[replace ? "replaceState" : "pushState"](
      { planId: next },
      "",
      "/plans/" + next,
    );
    setId(next);
  }
  function patch(values: Partial<typeof draft>) {
    set((d) => ({ ...d, draft: { ...d.draft, ...values } }));
  }
  function edit(i: number, key: Field, value: number) {
    set((d) => ({
      ...d,
      dirty: true,
      rows: d.rows.map((r, n) => (n === i ? { ...r, [key]: value } : r)),
    }));
  }
  function open(i: number) {
    const r = rows[i];
    const sample = !data.dirty && !r.limit && !r.spent && (i === 1 || i === 3);
    const spent = sample ? 6180 : r.spent;
    const limit = sample ? 8000 : r.limit;
    set({
      ...data,
      home: overview(id) ? id : home,
      index: i,
      pending: 0,
      draft: { ...data.settings[i], limit, spent },
    });
    go(
      i === 1
        ? spent > limit
          ? "groceries-over"
          : "groceries"
        : spent > limit
          ? "cafe-over"
          : "cafe",
    );
  }
  function save(october?: number) {
    const { spent, limit, ...settings } = draft;
    if (!limit) return;
    set({
      ...data,
      dirty: true,
      home: "saved",
      entertainment: data.entertainment - data.pending,
      pending: 0,
      october: october ?? data.october,
      rows: rows.map((r, i) => (i === index ? { ...r, spent, limit } : r)),
      settings: data.settings.map((s, i) => (i === index ? settings : s)),
    });
    go("saved");
  }
  function apply(limit: number, transfer: number, recurring: boolean) {
    set({
      ...data,
      draft: { ...draft, limit, recurring },
      pending: data.pending + transfer,
    });
    go(
      transfer
        ? cafe
          ? "cafe-transferred"
          : "groceries-transferred"
        : cafe
          ? "cafe-updated"
          : "groceries-updated",
      true,
    );
  }
  const total = (list: Row[], key: Field) =>
    list.reduce((s, r) => s + r[key], 0);
  const left = total(rows, "limit") - total(rows, "spent");
  const spent = total(rows, "spent");
  const close = () => go(draft.spent > draft.limit ? over : detail, true);
  return {
    id,
    go,
    open,
    patch,
    edit,
    save,
    apply,
    close,
    detail,
    over,
    cafe,
    total,
    left,
    spent,
    home,
    rows,
    index,
    draft,
    dirty: data.dirty,
    entertainment: data.entertainment - data.pending,
    settings: data.settings,
    october: data.october,
    category: rows[index].label,
  };
}
export type Flow = ReturnType<typeof usePlans>;
