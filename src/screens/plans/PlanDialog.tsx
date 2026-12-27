import { useState, useRef, useEffect } from "react";
import { Button, Dialog, DialogHeader } from "../../components";
import { fmt, type Flow } from "../../data/usePlans";
import { Amount } from "./Amount";
export function PlanDialog({ f }: { f: Flow }) {
  const { category, id, cafe, go, close, entertainment, draft, apply } = f;
  const transfer = id.endsWith("transfer"),
    available = entertainment - 1500;
  const [value, setValue] = useState(
    transfer
      ? draft.spent - draft.limit
      : Math.max(draft.spent + 500, draft.limit + 1000),
  );
  const next = transfer ? draft.limit + value : value;
  const invalid = value <= 0 || (transfer && value > available);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.querySelector("button")?.focus();
  }, []);
  return (
    <div
      className="veil"
      ref={ref}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") close();
        if (e.key === "Tab") {
          const items = ref.current!.querySelectorAll<HTMLElement>(
            "button:enabled,input,select",
          );
          const first = items[0],
            last = items[items.length - 1];
          if (e.shiftKey && e.target === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && e.target === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }}
    >
      {id === "error" ? (
        <Dialog onClose={close} onConfirm={f.save} />
      ) : id === "conflict" ? (
        <section
          className="bg-dialog conflict"
          role="dialog"
          aria-label="Два плана на октябрь"
        >
          <DialogHeader title="Два плана на октябрь" onClose={close} />
          <div>
            <strong>Какой лимит оставить на октябрь?</strong>На октябрь уже
            задан лимит {fmt(f.october)} ₽.
            <br />
            По повторяющемуся плану лимит составит {fmt(draft.limit)} ₽.
            <br />
            Сентябрь не изменится.
          </div>
          <Button
            label={"Оставить " + fmt(f.october) + " ₽"}
            onClick={() => f.save(f.october)}
          />
          <Button
            variant="refund"
            label={"Выбрать " + fmt(draft.limit) + " ₽"}
            onClick={() => f.save(draft.limit)}
          />
        </section>
      ) : (
        <section
          role="dialog"
          aria-label="Лимит категории"
          className="bg-dialog wide limit-edit"
        >
          <DialogHeader title="Лимит категории" onClose={close} />
          <div className="bg-segments">
            <button
              aria-pressed={transfer}
              onClick={() => go(cafe ? "cafe-transfer" : "transfer", true)}
            >
              Перенести лимит
            </button>
            <button
              aria-pressed={!transfer}
              onClick={() => go(cafe ? "cafe-change" : "change", true)}
            >
              Изменить лимит
            </button>
          </div>
          {transfer && (
            <div>
              Из какой категории
              <div className="choice">
                Развлечения<span>Доступно {fmt(available)} ₽</span>
              </div>
            </div>
          )}
          <div>
            {transfer ? "Сумма переноса" : "Новый лимит"}
            <label className="limit-value">
              <Amount
                value={value}
                change={setValue}
                invalid={invalid}
                label={transfer ? "Сумма переноса" : "Новый лимит"}
              />
            </label>
            {invalid && (
              <span className="negative" role="alert">
                {value <= 0
                  ? "Введите сумму больше 0 ₽"
                  : "Доступно " + fmt(available) + " ₽"}
              </span>
            )}
          </div>
          <div className="limit-diff">
            <div>
              <span>
                {transfer ? category : "Лимит на " + category.toLowerCase()}
              </span>
              {fmt(draft.limit)} → {fmt(invalid ? draft.limit : next)} ₽
            </div>
            {transfer ? (
              <div>
                <span>Развлечения</span>
                {fmt(entertainment)} →{" "}
                {fmt(entertainment - (invalid ? 0 : value))} ₽
              </div>
            ) : (
              <div className="limit-total">
                Остаток　{fmt(next - draft.spent)} ₽
              </div>
            )}
          </div>
          <footer>
            {transfer ? (
              <>
                <Button variant="refund" label="Отмена" onClick={close} />
                <Button
                  disabled={invalid}
                  label={"Перенести " + fmt(value) + " ₽"}
                  onClick={() => apply(next, value, draft.recurring)}
                />
              </>
            ) : (
              <>
                <Button
                  disabled={invalid}
                  label="Только сейчас"
                  onClick={() => apply(next, 0, false)}
                />
                <Button
                  disabled={invalid}
                  variant="refund"
                  label="С этого периода"
                  onClick={() => apply(next, 0, true)}
                />
              </>
            )}
          </footer>
        </section>
      )}
    </div>
  );
}
