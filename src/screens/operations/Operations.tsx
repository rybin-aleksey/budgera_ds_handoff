import { useEffect, useRef } from "react";
import type { ScreenId } from "../registry";
import { Journal, Summary } from "./parts/Journal";
import { Details } from "./parts/Details";
import { Bulk } from "./parts/Bulk";
import { Sidebar } from "../../components";
import { OperationsContext, useOperations } from "../../data/useOperations";
import "./operations.css";
import "./graphics.css";
export function Operations({ id: initial }: { id: ScreenId }) {
  const flow = useOperations(initial),
    { id, go, back } = flow;
  const bulk = ["selection", "bulk", "preview", "partial"].includes(id);
  const modal = bulk && id !== "selection";
  const details = [
    "uncategorized",
    "categories",
    "categorized",
    "details",
    "split",
    "allocated",
  ].includes(id);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!location.pathname.startsWith("/operations/")) return;
    const el = root.current!;
    if (modal)
      el.querySelector<HTMLButtonElement>(".bulk-card button")?.focus();
    if (id === "categories")
      el.querySelector<HTMLInputElement>(".finder input")?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape" && (bulk || details)) back();
      if (modal && e.key === "Tab") {
        const list = el.querySelectorAll<HTMLButtonElement>(
          ".bulk-card button:enabled",
        );
        const first = list[0],
          last = list[list.length - 1];
        if (e.target === (e.shiftKey ? first : last)) {
          e.preventDefault();
          (e.shiftKey ? last : first).focus();
        }
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [flow]);
  return (
    <OperationsContext.Provider value={flow}>
      <div
        ref={root}
        className={"budgera operations " + (details ? "has-card " : "") + id}
      >
        <div className="workspace" inert={modal}>
          <Sidebar
            onChange={(s) =>
              s === "plans" ? location.assign("/plans/all") : go("all")
            }
          />
          <Journal id={id} bulk={bulk} />
          {details ? <Details id={id} /> : <Summary empty={id === "empty"} />}
        </div>
        {modal && (
          <div
            className="veil"
            onClick={(e) => {
              if (e.target === e.currentTarget) back();
            }}
          >
            <Bulk id={id} />
          </div>
        )}
      </div>
    </OperationsContext.Provider>
  );
}
