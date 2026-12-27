import { useEffect, useState, useRef } from "react";
import {
  Sidebar,
  PeriodPicker,
  PlanTableHeader,
  PlanGroupHeader,
  ChartCard,
  Notice,
  Switcher,
  Button,
} from "../../components";
import type { PlanId } from "./registry";
import {
  usePlans,
  fmt,
  overview,
  dialog,
  type Flow,
} from "../../data/usePlans";
import { PlanDialog } from "./PlanDialog";
import { Amount } from "./Amount";
import "./plans.css";
type Props = { f: Flow };
function ExpenseTable({ f }: Props) {
  const { id, rows, total, open, edit, go } = f;
  const zero = id === "no-plan" || id === "setup";
  const attention = id === "attention";
  const [collapsed, toggle] = useState([false, id === "setup"]);
  const alerts = rows
    .map((r, i) =>
      r.spent > 0 && r.spent >= (r.limit * f.settings[i].percent) / 100
        ? i
        : -1,
    )
    .filter((i) => i >= 0);
  function row(i: number) {
    const r = rows[i],
      balance = r.limit - r.spent;
    return (
      <div className={"expense e" + i} key={i}>
        <div className="bg-grid">
          <button className="bg-row" onClick={() => open(i)}>
            <span className="round" />
            {r.label}
          </button>
          <Amount
            label={r.label + " — план"}
            value={r.limit}
            change={(n) => edit(i, "limit", n)}
          />
          <Amount
            label={r.label + " — факт"}
            value={r.spent}
            change={(n) => edit(i, "spent", n)}
          />
          <span
            className={
              "money " +
              (balance < 0 ? "negative" : alerts.includes(i) ? "near" : "")
            }
          >
            {fmt(balance)} <span className="rub">₽</span>
          </span>
          <button
            className="open-plan"
            aria-label={"Открыть " + r.label}
            onClick={() => open(i)}
          />
        </div>
      </div>
    );
  }
  function group(fixed: boolean) {
    const k = fixed ? 0 : 1,
      expanded = !collapsed[k];
    const indices = fixed ? [0, 1, 2] : [3, 4, 5];
    const list = indices.map((i) => rows[i]);
    return (
      <section key={k}>
        <PlanGroupHeader
          label={fixed ? "Обязательные расходы" : "Необязательные расходы"}
          expanded={expanded}
          limit={total(list, "limit")}
          spent={total(list, "spent")}
          onClick={() => {
            if (zero && !fixed) go(expanded ? "setup" : "no-plan");
            else toggle(collapsed.map((x, i) => (k === i ? !x : x)));
          }}
        />
        {expanded && indices.map(row)}
      </section>
    );
  }
  return (
    <div className={"expenses " + (zero ? "zero" : "")}>
      <div>
        <button aria-pressed={!attention} onClick={() => go(zero ? id : "all")}>
          Все
        </button>
        <button aria-pressed={attention} onClick={() => go("attention")}>
          Требуют внимания · {alerts.length}
        </button>
      </div>
      <PlanTableHeader balance={zero ? "Осталось" : "Остаток"} />
      {attention ? (
        <section>
          {alerts.length ? (
            alerts.map(row)
          ) : (
            <Notice
              title="Все расходы в пределах плана"
              description="Нет категорий, требующих внимания."
              action="Все категории"
              onClick={() => go("all")}
            />
          )}
        </section>
      ) : (
        [!zero, zero].map(group)
      )}
    </div>
  );
}
function Overview({ f }: Props) {
  const { id, go } = f,
    period = id === "period";
  const left = f.dirty
    ? f.left
    : period
      ? 1820
      : id === "attention"
        ? 4600
        : f.left;
  const spent = f.spent || (!f.dirty ? 64380 : 0);
  const [month, setMonth] = useState(8);
  const date = new Date(2026, month, 1),
    name = date.toLocaleString("ru", { month: "long" }),
    short = name.slice(0, 3);
  const change = () => go(period ? f.home : "period");
  return (
    <>
      <div className="forecast">
        <header>
          <PeriodPicker
            period={name}
            onPrev={() => setMonth(month - 1)}
            onNext={() => setMonth(month + 1)}
            onClick={() => setMonth(8)}
          />
          <img src="/plans/07ea70009fa802de.svg" alt="Настройки" />
        </header>
        <div
          role="button"
          tabIndex={0}
          aria-label={period ? "Сбросить период" : "Выбрать период"}
          onClick={change}
          onKeyDown={(e) => {
            if (e.key === "Enter") change();
          }}
          className={"trend " + (period ? "selected" : "")}
        >
          <div className="metrics">
            <div>
              <b>
                {fmt(spent)} <span className="rub">₽</span>
              </b>
              Потрачено с 1 {short}.
            </div>
            <div>
              <b>
                {fmt(left)} <span className="rub">₽</span>
              </b>
              Осталось по плану
            </div>
            <div>
              <b>
                {fmt(116647 - spent - left)} <span className="rub">₽</span>
              </b>
              Свободно до {new Date(2026, month + 1, 0).getDate()} {short}.
            </div>
          </div>
          <small>{period ? "68 514" : "72 975"} ₽</small>
        </div>
      </div>
      {period ? (
        <div className="plan-prompts">
          <ChartCard />
          <ChartCard message="Выберите период на графике, чтобы увидеть запланированные операции" />
        </div>
      ) : (
        <ExpenseTable key={id} f={f} />
      )}
    </>
  );
}
function Detail({ f }: Props) {
  const { id, draft, category, patch, go, cafe } = f;
  const { limit, spent, recurring, notify, percent } = draft;
  const invalid = !limit,
    over = spent > limit && !invalid,
    empty = id === "empty",
    chart = empty || id === "groceries-chart";
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (!busy) return;
    const t = setTimeout(() => {
      setBusy(false);
      if (new URLSearchParams(location.search).get("error") === "1")
        go("error");
      else f.save();
    }, 250);
    return () => clearTimeout(t);
  }, [busy, id]);
  const select = () =>
    go(chart ? (over ? f.over : f.detail) : cafe ? "empty" : "groceries-chart");
  return (
    <>
      <header className="plan-back">
        <button onClick={() => go(f.home)}>
          <img src="/plans/364a493ce3a9ca5e.svg" alt="" />
          Все планы
        </button>
      </header>
      <div className="plan-content">
        <div className="plan-summary">
          <strong>{category}</strong>
          <div className="metrics">
            <div>
              <b>
                {fmt(spent)} <span className="rub">₽</span>
              </b>
              {cafe ? "Расходы за сентябрь" : "Расходы до 29 окт."}
            </div>
            <div className={invalid ? "excess" : ""}>
              <b>
                <Amount
                  label="Лимит"
                  invalid={invalid}
                  value={limit}
                  change={(n) => {
                    patch({ limit: n });
                    if (!n) go("invalid", true);
                    else if (invalid) go(f.detail, true);
                  }}
                />
              </b>
              {invalid ? (
                <span role="alert">Введите сумму больше 0 ₽</span>
              ) : cafe ? (
                "План на сентябрь"
              ) : (
                "план на 30 сен - 29 окт"
              )}
            </div>
            <div className={over ? "excess" : ""}>
              <b>
                {invalid ? "—" : fmt(Math.abs(limit - spent))}{" "}
                <span className="rub">₽</span>
              </b>
              {over
                ? "Перерасход"
                : invalid
                  ? "Остаток"
                  : cafe
                    ? "Остаток на сентябрь"
                    : "Остаток до 29 окт."}
            </div>
          </div>
          {!invalid && (
            <div
              role="button"
              tabIndex={0}
              aria-label={chart ? "Сбросить период" : "Выбрать даты"}
              onClick={select}
              onKeyDown={(e) => {
                if (e.key === "Enter") select();
              }}
              className={
                "category-chart " +
                (over ? "crossed " : "") +
                (empty ? "range" : "")
              }
            >
              <small>{over ? "9 000" : fmt(limit)} ₽</small>
            </div>
          )}
          {over && !chart && (
            <div className="overrun">
              Расходы на {category.toLowerCase()} превысили лимит на{" "}
              {fmt(spent - limit)} ₽.
              <Button
                variant="refund"
                label="Редактировать"
                onClick={() => go(cafe ? "cafe-transfer" : "transfer")}
              />
            </div>
          )}
        </div>
        {empty ? (
          <Notice
            title="С 5 по 7 сентября операций нет"
            description="Сбросьте выделение на графике, чтобы увидеть все покупки за сентябрь."
            action="Показать весь сентябрь"
            onClick={select}
          />
        ) : chart ? (
          <ChartCard />
        ) : (
          <div className="plan-settings">
            <div>
              <div>
                Период
                <select
                  className="choice"
                  aria-label="Период"
                  value={Number(recurring)}
                  onChange={(e) => {
                    const next = !!Number(e.target.value);
                    patch({ recurring: next });
                    if (next && f.index === 3 && limit !== f.october)
                      go("conflict");
                  }}
                >
                  <option value="1">Каждый месяц 1-30 сен.</option>
                  <option value="0">Только сентябрь</option>
                </select>
              </div>
              <div>
                Уведомить о приближении к лимиту
                <div className="bg-row">
                  <select
                    className="choice"
                    aria-label="Порог уведомления"
                    value={percent}
                    onChange={(e) =>
                      patch({ percent: Number(e.target.value), notify: true })
                    }
                  >
                    {[50, 70, 80, 90, 100].map((n) => (
                      <option key={n} value={n}>
                        При достижении {n}%
                      </option>
                    ))}
                  </select>
                  <Switcher
                    isActive={notify}
                    onChange={() => patch({ notify: !notify })}
                  />
                </div>
              </div>
            </div>
            <Button
              disabled={invalid || busy}
              label={busy ? "Сохранение…" : "Сохранить"}
              onClick={() => setBusy(true)}
            />
          </div>
        )}
      </div>
    </>
  );
}
export function Plans({ id: initial }: { id: PlanId }) {
  const f = usePlans(initial),
    { id, go } = f;
  const reverse = id === "saved" || id === "period";
  const main = useRef<HTMLElement>(null);
  useEffect(() => {
    if (location.pathname === "/plans/" + id)
      document.title = (overview(id) ? "Планы" : f.category) + " · Budgera";
    if (!dialog(id)) main.current?.scrollTo?.(0, 0);
  }, [id]);
  return (
    <div className="budgera operations plan-ui">
      <div className="workspace" inert={dialog(id)}>
        <Sidebar
          active="plans"
          onChange={(key) =>
            key === "plans" ? go("all") : location.assign("/")
          }
          onAdd={() => f.open(1)}
        />
        <aside>
          <header>
            Планы
            <div>
              {f.dirty
                ? fmt(f.left)
                : reverse || id === "no-plan" || id === "setup"
                  ? "7 455"
                  : id === "attention"
                    ? "4 600"
                    : "19 120"}{" "}
              <span className="rub">₽</span>
              <small>Ещё в планах</small>
            </div>
          </header>
          {reverse && <div>Поступления</div>}
          <div aria-current="page">
            <button onClick={() => go("all")}>Расходы</button>
          </div>
          {!reverse && <div>Поступления</div>}
        </aside>
        <main ref={main}>
          {overview(id) ? <Overview f={f} /> : <Detail f={f} />}
        </main>
      </div>
      {dialog(id) && <PlanDialog key={id} f={f} />}
    </div>
  );
}
