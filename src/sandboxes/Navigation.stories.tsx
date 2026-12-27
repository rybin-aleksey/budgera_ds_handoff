import { useState } from "react";
import {
  Sidebar,
  OperationSegmentedControl,
  PlanSegmentedControl,
  TransactionRow,
  PlanGroup,
  Dialog,
  Button,
} from "../components";
export default { title: "Sandboxes/Navigation" };
function Sections() {
  const [active, go] = useState("operations"),
    [kind, set] = useState("Расход"),
    [plan, change] = useState("Расходы"),
    [open, toggle] = useState(true),
    [action, show] = useState("");
  return (
    <div className="bg-row demo-surface">
      <Sidebar
        active={active === "operations" ? "operations" : "plans"}
        onChange={(s) => {
          go(s);
          show("");
        }}
        onAdd={() => show("Добавление")}
        onSettings={() => show("Настройки")}
      />
      <div className="grow bg-stack">
        {active === "operations" ? (
          <>
            <h2>Операции</h2>
            <OperationSegmentedControl
              selected={kind as "Расход" | "Доход" | "Перевод" | "Долг"}
              onChange={set}
            />
            {kind === "Расход" ? (
              <TransactionRow />
            ) : kind === "Доход" ? (
              <TransactionRow label="Доход" state="income" amount={85000} />
            ) : (
              <span>{kind} · операций нет</span>
            )}
          </>
        ) : (
          <>
            <h2>Планы</h2>
            <PlanSegmentedControl
              selected={plan === "Расходы" ? "Расходы" : "Поступления"}
              onChange={change}
            />
            {plan === "Расходы" ? (
              <PlanGroup expanded={open} onToggle={() => toggle(!open)} />
            ) : (
              <span>Поступлений нет</span>
            )}
          </>
        )}
        {action && <output>{action}</output>}
      </div>
    </div>
  );
}
export const SectionsDemo = {
  name: "Разделы и фильтры",
  render: () => <Sections />,
};
function Modal() {
  const [open, toggle] = useState(false);
  const [status, set] = useState("");
  return (
    <div className="bg-stack">
      {open ? (
        <Dialog
          onClose={() => toggle(false)}
          onConfirm={() => {
            set("План сохранён");
            toggle(false);
          }}
        />
      ) : (
        <Button
          label="Открыть диалог"
          onClick={() => {
            set("");
            toggle(true);
          }}
        />
      )}
      <output>{status}</output>
    </div>
  );
}
export const ModalDemo = {
  name: "Открытие и закрытие диалога",
  render: () => <Modal />,
};
