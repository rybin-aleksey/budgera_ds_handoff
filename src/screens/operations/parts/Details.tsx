import { useState } from "react";
import { useFlow, labels, format } from "../../../data/useOperations";
import {
  Button,
  CategoryTile,
  Chevron,
  MoreIcon,
  OperationHeader,
  OperationSegmentedControl,
} from "../../../components";
import type { ScreenId } from "../../registry";

function Tile({
  n,
  chip = false,
  click,
}: {
  n: number;
  chip?: boolean;
  click?: () => void;
}) {
  return (
    <div className={"category cat" + n}>
      <CategoryTile
        onClick={click}
        group={chip ? "recommended" : "all"}
        label={labels[n]}
      />
    </div>
  );
}
export function Add({ part = false }: { part?: boolean }) {
  return (
    <span className="add-chip">
      <MoreIcon />
      {part ? "Выбрать категорию" : "Добавить категорию"}
    </span>
  );
}
function Split({ done }: { done: boolean }) {
  const { go, parts, update, amount, distribute } = useFlow();
  const left = amount - parts[0] - parts[1];
  const toggle = () => (done ? go("split", { parts: [0, 0] }) : distribute());
  return (
    <div className="op-band parts">
      <div className="line">
        <strong>Разделить по категориям</strong>
        <button aria-label="Свернуть разделение" onClick={() => go("details")}>
          <Chevron expanded />
        </button>
      </div>
      {[1, 2].map((n) => (
        <div key={n} className="split-line">
          <span>Часть {n}</span>
          {done ? (
            <Tile chip click={toggle} n={n === 1 ? 17 : 18} />
          ) : (
            <button onClick={toggle}>
              <Add part />
            </button>
          )}
          <span>
            {n === 2 && (
              <button className={done ? "muted" : "link"} onClick={distribute}>
                Назначить остаток
              </button>
            )}
          </span>
          <label className="field figure">
            <input
              aria-label={"Сумма части " + n}
              value={format(parts[n - 1])}
              inputMode="numeric"
              onFocus={(e) => e.target.select()}
              onChange={(e) => {
                const raw = e.target.value.replace(/\s/g, "");
                if (/^\d{0,9}$/.test(raw))
                  update({
                    parts: parts.map((a, i) => (i === n - 1 ? Number(raw) : a)),
                  });
              }}
            />{" "}
            ₽
          </label>
          <button
            onClick={() => go(done ? "split" : "details", { parts: [0, 0] })}
          >
            <img
              src="/operations/9f40b05391b8a763.svg"
              alt="Убрать"
              width="24"
            />
          </button>
        </div>
      ))}
      <div className="line split-total">
        <button className="link" onClick={toggle}>
          Добавить категорию
        </button>
        <span>Осталось распределить</span>
        <b className="figure">{format(left)} ₽</b>
      </div>
    </div>
  );
}
function Search() {
  const [query, setQuery] = useState("");
  const { go, back } = useFlow();
  const choose = (category: number) => go("categorized", { category });
  const matches = [
    5, 21, 6, 7, 12, 17, 18, 0, 1, 2, 3, 4, 8, 9, 10, 11, 13, 14, 15, 16, 19,
  ].filter((n) => labels[n].toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <div className="op-band finder">
      <div className="line">
        {[1, 2, 4, 6, 3].map((n) => (
          <Tile key={n} click={() => choose(n)} n={n} chip />
        ))}
        <button onClick={back} aria-label="Закрыть категории">
          <Chevron expanded />
        </button>
      </div>
      <input
        className="field"
        placeholder="Найти категорию"
        aria-label="Найти категорию"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && matches.length) choose(matches[0]);
        }}
      />
      <div className="options">
        <div>
          {!matches.length && <p role="status">Категорий не найдено</p>}
          {matches.map((n) => (
            <button
              onClick={() => choose(n)}
              key={n}
              className={"line cat" + n}
            >
              <i className="round" />
              {labels[n]}
              {n === 7 && <Chevron />}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
export function Details({ id }: { id: ScreenId }) {
  const { go, back, category, amount, save, parts } = useFlow();
  const [type, setType] = useState<"Расход" | "Доход" | "Перевод" | "Долг">(
    id === "allocated" ? "Расход" : "Доход",
  );
  const search = () => go("categories", { returnTo: id });
  const picked = id === "categorized";
  return (
    <main className="op-details">
      <OperationHeader onBack={back} />
      <div className="op-form">
        <h2>Детали</h2>
        <OperationSegmentedControl
          selected={type}
          onChange={(s) => setType(s as typeof type)}
        />
        <div className="field figure amount">{format(amount)} ₽</div>
        {id === "split" || id === "allocated" ? (
          <Split done={id === "allocated"} />
        ) : id === "categories" ? (
          <Search />
        ) : (
          <div className="op-band line">
            {picked ? (
              <Tile n={category} chip click={search} />
            ) : (
              <button onClick={search}>
                <Add />
              </button>
            )}
            <button
              className="link"
              onClick={() => go("split", { parts: [0, 0] })}
            >
              Разделить по категориям
            </button>
            <button aria-label="Выбор категории" onClick={search}>
              <Chevron />
            </button>
          </div>
        )}
        <div className="fields">
          <div className="field">
            <img src="/operations/c221504db28c2d6e.svg" alt="" /># Наличные
            <span className="figure">241 712 ₽</span>
          </div>
          <div className="field muted">
            Плательщик
            <img src="/operations/bcad04bd8647fd15.svg" alt="" />
          </div>
          <div className="field">21 сентября 2026</div>
          <div className="field muted">
            <img src="/operations/e02eee22677cd5d2.svg" alt="" />
            Данные из QR-кода чека
          </div>
          <div className="field muted">
            <img src="/operations/3d8549e7371a08e1.svg" alt="" />
            Комментарий
          </div>
        </div>
        {id !== "details" && (
          <Button
            disabled={
              ["split", "allocated"].includes(id) &&
              (parts.some((x) => x <= 0) || parts[0] + parts[1] !== amount)
            }
            onClick={save}
          />
        )}
      </div>
    </main>
  );
}
