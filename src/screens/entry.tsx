import { createRoot } from "react-dom/client";
import { screens, planScreens } from "./registry";
import { ScreensIndex } from "./ScreensIndex";
import { ArrowLeft } from "lucide-react";
const path = location.pathname.replace(/\/$/, "");
const screen = screens.find(
  (s) =>
    s.route ===
    (path === "/operations/search" ? "/operations/categories" : path),
);
const plan = planScreens.find((s) => s.route === path);
const plans = path === "/plans" || !!plan;
if (path === "/demo") {
  void import("../main");
} else {
  document.title =
    (plan?.name ?? screen?.name ?? (plans ? "Планы" : "Разбор операций")) +
    " · Budgera";
  createRoot(document.getElementById("root")!).render(
    plan || screen ? (
      <>
        <a className="back-index" href={plans ? "/plans" : "/"}>
          <ArrowLeft size={16} />
          Все экраны
        </a>
        {plan ? (
          <plan.component id={plan.id} />
        ) : (
          screen && <screen.component id={screen.id} />
        )}
      </>
    ) : (
      <ScreensIndex plans={plans} />
    ),
  );
}
