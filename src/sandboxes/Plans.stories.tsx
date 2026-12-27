import { useState } from "react";
import {
  PlanCategoryRow,
  PlanTableHeader,
  PeriodPicker,
  Switcher,
  LimitDialog,
  AmountField,
  Button,
  PlanTotalsRow,
  plans,
  ChartCard,
} from "../components";
export default { title: "Sandboxes/Plans" };
function Budget() {
  const [month, period] = useState(8),
    [only, filter] = useState(false),
    [rows, update] = useState(plans),
    [index, select] = useState(-1),
    [mode, change] = useState("Перенести лимит"),
    [amount, set] = useState(500);
  const [available, debit] = useState(2500);
  const current = rows[index];
  const visible = rows.filter((r) => !only || r.spent > r.limit);
  return (
    <div className="demo-surface bg-stack">
      <PeriodPicker
        period={new Date(2026, month, 1).toLocaleDateString("ru-RU", {
          month: "long",
          year: "numeric",
        })}
        onNext={() => period(month + 1)}
        onPrev={() => period(month - 1)}
      />
      {month !== 8 ? (
        <>
          <ChartCard message="За выбранный период данных нет" />
          <Button label="Вернуться к сентябрю" onClick={() => period(8)} />
        </>
      ) : (
        <>
          <div className="bg-row">
            <span className="grow">Требуют внимания</span>
            <Switcher
              isActive={only}
              label="Требуют внимания"
              onChange={filter}
            />
          </div>
          {current ? (
            <LimitDialog
              available={available}
              category={current.label}
              limit={current.limit}
              amount={amount}
              mode={
                mode === "Перенести лимит"
                  ? "Перенести лимит"
                  : "Изменить лимит"
              }
              onMode={(v) => {
                change(v);
                set(v === "Перенести лимит" ? 500 : current.limit + 1000);
              }}
              onAmount={set}
              onClose={() => select(-1)}
              onConfirm={() => {
                if (mode === "Перенести лимит") debit((v) => v - amount);
                update(
                  rows.map((r) =>
                    r === current
                      ? {
                          ...r,
                          limit:
                            mode === "Перенести лимит"
                              ? r.limit + amount
                              : amount,
                        }
                      : r,
                  ),
                );
                select(-1);
              }}
            />
          ) : (
            <section>
              <small>
                Доступно для переноса из категории «Развлечения» ·{" "}
                {available.toLocaleString("ru-RU")} ₽
              </small>
              <PlanTableHeader />
              {visible.map((r) => (
                <PlanCategoryRow
                  key={r.label}
                  {...r}
                  onClick={() => {
                    select(rows.indexOf(r));
                    change("Перенести лимит");
                    set(500);
                  }}
                />
              ))}
              {!visible.length ? (
                <ChartCard message="Перерасхода нет" />
              ) : (
                <PlanTotalsRow
                  limit={visible.reduce((n, r) => n + r.limit, 0)}
                  spent={visible.reduce((n, r) => n + r.spent, 0)}
                />
              )}
            </section>
          )}
        </>
      )}
    </div>
  );
}
export const Manage = {
  name: "Контроль расходов и перенос лимита",
  render: () => <Budget />,
};
function Form() {
  const [value, set] = useState(8000),
    [active, toggle] = useState(false),
    [done, save] = useState(false);
  return (
    <div className="demo-surface bg-stack">
      <h2>Кафе и рестораны</h2>
      <AmountField
        value={value}
        onChange={(v) => {
          set(v);
          save(false);
        }}
        error={value > 0 ? "" : "Введите сумму больше 0 ₽"}
      />
      <div className="bg-row">
        <span className="grow">Уведомить при достижении 80%</span>
        <Switcher
          isActive={active}
          onChange={(v) => {
            toggle(v);
            save(false);
          }}
        />
      </div>
      <Button disabled={!(value > 0)} onClick={() => save(true)} />
      {done && (
        <output>
          Лимит установлен · {value.toLocaleString("ru-RU")} ₽
          {active
            ? " · Уведомление при " +
              (value * 0.8).toLocaleString("ru-RU") +
              " ₽"
            : ""}
        </output>
      )}
    </div>
  );
}
export const Create = { name: "Установка лимита", render: () => <Form /> };
