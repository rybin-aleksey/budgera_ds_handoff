import { createRoot } from "react-dom/client";
import { useState } from "react";
import {
  PlanGroup,
  PlanTableHeader,
  ReviewFilterChips,
  PlanCategoryRow,
  PeriodPicker,
} from "./components";
function App() {
  const [filter, set] = useState("Все");
  const [open, toggle] = useState(true);
  return (
    <main className="bg-demo">
      <h1>Планы</h1>
      <PeriodPicker />
      <ReviewFilterChips
        selected={filter === "Все" ? "Все" : "Не проверены"}
        onChange={set}
      />
      <PlanTableHeader />
      {filter === "Все" ? (
        <>
          <PlanGroup expanded={open} onToggle={() => toggle(!open)} />
          <PlanGroup type="flexible" />
        </>
      ) : (
        <PlanCategoryRow />
      )}
    </main>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
