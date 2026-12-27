import { useFlow, labels } from "../../../data/useOperations";
import {
  DayHeader,
  Notice,
  ReviewFilterChips,
  TransactionRow,
} from "../../../components";
import type { ScreenId } from "../../registry";
export function Summary({ empty }: { empty: boolean }) {
  const { go, message } = useFlow();
  return (
    <section className="op-summary">
      <img src="/operations/4c6123d311b6e514.svg" alt="" width="200" />
      {empty ? (
        <Notice
          title="Операций не найдено"
          description="За выбранный период на этих счетах нет непроверенных операций."
          action="Сбросить даты и счета"
          onClick={() => go("all")}
        />
      ) : (
        <div className="statistics">
          {message && <strong role="status">{message}</strong>}
          <div>
            Всего операций: <b>481</b>
          </div>
          <div>
            Самая ранняя: <b>14.11.2023</b>
          </div>
          <div>
            Удалённых: <b>29</b>
          </div>
        </div>
      )}
    </section>
  );
}
function GroupList() {
  const { rows } = useFlow();
  return (
    <>
      <DayHeader type="negative" amount={3068} />
      <div className="picked">
        <TransactionRow
          state="income"
          label={rows[6] ? labels[rows[6].category] + rows[6].extra : "Подарки"}
          amount={30000}
        />
        <TransactionRow label="Кафе и рестораны" amount={300} />
        <TransactionRow
          label="Кафе и рестораны"
          account={"# Наличные\nЯндекс Плюс"}
          amount={318}
        />
      </div>
      <div className="unknown">
        <TransactionRow
          label="Без категории"
          account={"# Наличные\nOzon — заказ 793421"}
          amount={2450}
        />
      </div>
      <DayHeader type="negative" date="пт, 18 сентября" amount={9550} />
      <div className="unknown">
        <TransactionRow
          label="Без категории"
          account={"# Наличные\nАТАН\nТопливо"}
          amount={2850}
        />
      </div>
      <div className="cafe">
        <TransactionRow
          label="Кафе и рестораны"
          account={"# Наличные\nРесторан Чайхана"}
          amount={6700}
        />
      </div>
      <DayHeader type="negative" date="чт, 17 сентября" amount={1410} />
      <div className="phone">
        <TransactionRow label="Мобильный телефон" amount={500} />
      </div>
      <div className="travel">
        <TransactionRow
          label="Проезд"
          account={"ВТБ\nТест массового ручного ввода 3/3"}
          amount={120}
        />
      </div>
    </>
  );
}
export function Journal({ id, bulk }: { id: ScreenId; bulk: boolean }) {
  const { go, open, rows, index, category } = useFlow();
  const select = () => go("selection", { replace: false });
  const plain = [
    "all",
    "pending",
    "sync-error",
    "empty",
    "categorized",
  ].includes(id);
  const split = id === "allocated";
  return (
    <aside className={"journal" + (bulk ? " multiple" : "")}>
      <header>
        <div className="line">
          {bulk ? (
            <>
              <button aria-label="Снять выделение" onClick={() => go("all")}>
                <img src="/operations/e5743aebcef92694.svg" width="16" alt="" />
              </button>
              Выбраны 3 операции
            </>
          ) : (
            "Операции"
          )}
          <span className="figure">{bulk ? "29 382" : "241 029"} ₽</span>
        </div>
        <div className="tools">
          <button onClick={() => go("empty")}>
            <img
              width="16"
              alt="Фильтр"
              src="/operations/89512fd74708a16b.svg"
            />
          </button>
          <div className="lookup">
            <img src="/operations/792ca5e6d539f2b2.svg" width="16" alt="" />
            Искать по плательщику, сумме и комментарию
          </div>
          {!bulk && (
            <div>
              <button onClick={select} aria-label="Выбрать операции">
                <img
                  src="/operations/b2fb0a01e847df7f.svg"
                  width="16"
                  alt="Список"
                />
              </button>
              <button onClick={() => go("empty")}>
                <img
                  src="/operations/652e945bc7dc43e9.svg"
                  width="16"
                  alt="Календарь"
                />
              </button>
            </div>
          )}
        </div>
        {!bulk && (
          <ReviewFilterChips
            onChange={(s) => go(s === "Все" ? "all" : "pending")}
            selected={
              id === "pending" || id === "empty" ? "Не проверены" : "Все"
            }
          />
        )}
      </header>
      <div className="records">
        {id === "sync-error" && (
          <Notice
            title="Не удалось обновить счёт"
            description="Показаны ранее загруженные операции. Обновите счёт, чтобы проверить новые."
            action="Обновить счёт"
            onClick={() => go("all", { message: "Счёт обновлён" })}
          />
        )}
        {bulk ? (
          <GroupList />
        ) : (
          id !== "empty" && (
            <>
              <DayHeader />
              {rows.map((r, i) => {
                const current = (!plain || id === "categorized") && index === i;
                const n = current ? (split ? 17 : category) : r.category;
                if (id === "pending" && r.reviewed) return null;
                return (
                  <div
                    key={i}
                    className={
                      n === 22
                        ? "unknown"
                        : n === 17
                          ? "groceries"
                          : n === 6
                            ? "cafe"
                            : n === 18
                              ? "travel"
                              : n === 0
                                ? "income"
                                : n === 2
                                  ? "phone"
                                  : n === 5
                                    ? "health"
                                    : "cat" + n
                    }
                  >
                    {i === 4 && (
                      <DayHeader
                        date="вс, 20 сентября"
                        type="negative"
                        amount={2540}
                      />
                    )}
                    <TransactionRow
                      onClick={() => open(i)}
                      onMark={select}
                      label={
                        current && split
                          ? "Продукты, Проезд"
                          : labels[n] + (current ? "" : r.extra)
                      }
                      amount={r.amount}
                      account={n === 22 ? "ВТБ" : "# Наличные"}
                      state={
                        current
                          ? "selected"
                          : i === 3 || i === 6
                            ? "income"
                            : r.reviewed
                              ? "reviewed"
                              : "pending"
                      }
                    />
                  </div>
                );
              })}
            </>
          )
        )}
      </div>
      {bulk && (
        <footer>
          {["Категория", "Контрагент", "Удалить"].map((s, i) => (
            <span
              key={s}
              role={i === 0 ? "button" : undefined}
              tabIndex={i === 0 ? 0 : undefined}
              onKeyDown={(e) => {
                if (i === 0 && e.key === "Enter") go("bulk");
              }}
              onClick={() => {
                if (i === 0) go("bulk");
              }}
            >
              <img
                width="22"
                src={
                  [
                    "/operations/e6701b6d4fc9e7fe.svg",
                    "/operations/6c501cee38e6070c.svg",
                    "/operations/68ce85bdb218ffc1.svg",
                  ][i]
                }
                alt=""
              />
              {s}
            </span>
          ))}
        </footer>
      )}
    </aside>
  );
}
