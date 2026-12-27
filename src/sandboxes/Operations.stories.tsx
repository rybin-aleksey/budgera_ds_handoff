import { useState } from "react";
import {
  Button,
  ReviewFilterChips,
  CategoryTile,
  TransactionRow,
  DayHeader,
  Notice,
  DialogHeader,
  AmountField,
  plans,
} from "../components";
export default { title: "Sandboxes/Operations" };
function Journal() {
  const [rows, setRows] = useState([
    { label: "Без категории", amount: 2348, done: false },
    { label: "Кафе и рестораны", amount: 1120, done: false },
    { label: "Проезд", amount: 310, done: true },
  ]);
  const [filter, setFilter] = useState("Все");
  const [selected, select] = useState<number[]>([]);
  const [category, choose] = useState("Продукты");
  const [edit, open] = useState(false);
  const visible = rows
    .map((r, i) => ({ ...r, i }))
    .filter((r) => filter === "Все" || !r.done);
  const toggle = (i: number) =>
    select(
      selected.includes(i) ? selected.filter((k) => k !== i) : [...selected, i],
    );
  function save() {
    setRows(
      rows.map((r, i) =>
        selected.includes(i) ? { ...r, label: category, done: true } : r,
      ),
    );
    select([]);
    open(false);
  }
  return (
    <div className="demo-surface bg-stack">
      <h2>Операции</h2>
      <ReviewFilterChips
        selected={filter === "Все" ? "Все" : "Не проверены"}
        onChange={(v) => {
          setFilter(v);
          select([]);
          open(false);
        }}
      />
      {visible.length ? (
        <section>
          <DayHeader
            type="negative"
            amount={visible.reduce((n, r) => n + r.amount, 0)}
          />
          {visible.map((r) => (
            <TransactionRow
              key={r.i}
              label={r.label}
              amount={r.amount}
              state={
                selected.includes(r.i)
                  ? "selected"
                  : r.done
                    ? "reviewed"
                    : "pending"
              }
              onClick={() => toggle(r.i)}
              onMark={() =>
                setRows(
                  rows.map((t, j) => (j === r.i ? { ...t, done: !t.done } : t)),
                )
              }
            />
          ))}
        </section>
      ) : (
        <Notice
          title="Операций не найдено"
          description="Все операции проверены."
          action="Показать все"
          onClick={() => setFilter("Все")}
        />
      )}
      {edit && selected.length > 0 ? (
        <section className="bg-stack">
          <DialogHeader
            title="Изменить категории"
            onClose={() => open(false)}
          />
          <div className="bg-row">
            {plans.map((r) => (
              <CategoryTile
                key={r.label}
                label={r.label}
                selected={category === r.label}
                onClick={() => choose(r.label)}
              />
            ))}
          </div>
          <strong>Предпросмотр</strong>
          {selected.map((i) => (
            <div key={i}>
              {rows[i].label} → {category}
            </div>
          ))}
          <Button label="Сохранить" onClick={save} />
        </section>
      ) : (
        <Button
          disabled={!selected.length}
          label={
            selected.length
              ? "Изменить категории · " + selected.length
              : "Выберите операции"
          }
          onClick={() => open(true)}
        />
      )}
    </div>
  );
}
export const Review = {
  name: "Проверка и групповой выбор",
  render: () => <Journal />,
};
function Split() {
  const [first, setFirst] = useState(25000),
    [second, setSecond] = useState(0),
    [done, save] = useState(false);
  const left = 30000 - first - second;
  return (
    <div className="demo-surface bg-stack">
      <h2>Разделить 30 000 ₽ по категориям</h2>
      <AmountField
        label="Продукты"
        value={first}
        onChange={(v) => {
          setFirst(v);
          save(false);
        }}
      />
      <AmountField
        label="Проезд"
        value={second}
        onChange={(v) => {
          setSecond(v);
          save(false);
        }}
      />
      <Button
        label="Назначить остаток"
        variant="refund"
        disabled={!(first > 0 && first < 30000)}
        onClick={() => {
          setSecond(30000 - first);
          save(false);
        }}
      />
      <span>
        Осталось распределить ·{" "}
        {Number.isFinite(left) ? left.toLocaleString("ru-RU") + " ₽" : "—"}
      </span>
      <Button
        disabled={left !== 0 || first <= 0 || second <= 0}
        onClick={() => save(true)}
      />
      {done && <output>Сохранено</output>}
    </div>
  );
}
export const Distribution = {
  name: "Разделение суммы",
  render: () => <Split />,
};
