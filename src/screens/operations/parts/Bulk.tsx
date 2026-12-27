import { useFlow } from "../../../data/useOperations";
import {
  Button,
  DialogHeader,
  Chevron,
  CategoryTile,
} from "../../../components";
import type { ScreenId } from "../../registry";
import { Add } from "./Details";
export function Bulk({ id }: { id: ScreenId }) {
  const { go, finish, back, replace, update } = useFlow();
  const partial = id === "partial",
    empty = id === "bulk";
  return (
    <section
      className="bulk-card"
      role="dialog"
      aria-modal="true"
      aria-label="Изменение категорий"
    >
      <DialogHeader
        onClose={back}
        title={partial ? "Сохранены 2 из 3 операций" : "Изменить категории"}
      />
      {partial ? (
        <div className="warning">
          Не удалось добавить категорию «Проезд» к одной операции. Повторите
          попытку.
        </div>
      ) : (
        <>
          <div>Выбраны 3 операции. У всех уже есть категории.</div>
          <div className="bg-segments">
            <button
              aria-pressed={!replace}
              onClick={() => update({ replace: false })}
            >
              Добавить
            </button>
            <button
              aria-pressed={replace}
              onClick={() => update({ replace: true })}
            >
              Заменить
            </button>
          </div>
          <div className="op-band line">
            {empty ? (
              <button onClick={() => go("preview")}>
                <Add />
              </button>
            ) : (
              <div className="cat18">
                <CategoryTile
                  onClick={() => go("bulk")}
                  group="recommended"
                  label="Проезд"
                />
              </div>
            )}
            <button
              aria-label="Выбор категории"
              onClick={() => go(empty ? "preview" : "bulk")}
            >
              <Chevron />
            </button>
          </div>
        </>
      )}
      {!empty && <div>{partial ? "Результат сохранения" : "Предпросмотр"}</div>}
      <div className="result">
        {empty ? (
          <>
            <strong>Предпросмотр</strong>
            <small>
              Выберите категорию, чтобы увидеть, как изменятся 3 операции.
            </small>
          </>
        ) : (
          ["+30 000 ₽", "−300 ₽", "−318 ₽"].map((s, i) => (
            <div key={s}>
              <span>{s}</span>
              <strong>{i ? "Кафе и рестораны" : "Подарки"}</strong>
              <span
                className={
                  !partial ? "accent" : i === 2 ? "negative" : "positive"
                }
              >
                {!partial
                  ? replace
                    ? "→ Проезд"
                    : "+ Проезд"
                  : i === 2
                    ? "Не сохранено"
                    : "Сохранено"}
              </span>
            </div>
          ))
        )}
      </div>
      <footer className="line">
        <button onClick={back}>{partial ? "Закрыть" : "Отмена"}</button>
        <Button
          onClick={() => (partial ? finish(3) : go("partial"))}
          disabled={empty}
          label={
            partial
              ? "Повторить для 1 операции"
              : replace
                ? "Заменить у 3 операций"
                : "Добавить к 3 операциям"
          }
        />
      </footer>
    </section>
  );
}
