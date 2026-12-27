import { screens, planScreens } from "./registry";
import { ArrowUpRight } from "lucide-react";
import "./screens.css";
export function ScreensIndex({ plans = false } = {}) {
  return (
    <main className="collection">
      <header>
        <img width="40" src="/operations/cd4a637168fe3237.svg" alt="" />
        Budgera
        <span>
          <a className="flow-link" href={plans ? "/" : "/plans"}>
            {plans ? "01 · Разбор операций" : "02 · Создание и контроль планов"}{" "}
            ↗
          </a>
        </span>
      </header>
      <h1>
        {plans
          ? "Создание и контроль планов"
          : "Разбор автоматически загруженных операций"}
      </h1>
      {(plans
        ? [
            ["Обзор расходов", 0, 4],
            ["План на продукты", 4, 11],
            ["Крайние состояния", 11, 16],
            ["Изменение лимитов", 16, 23],
          ]
        : [
            ["Журнал", 0, 2],
            ["Одна операция", 2, 8],
            ["Групповое изменение", 8, 11],
            ["Крайние состояния", 11, 14],
          ]
      ).map(([title, start, end]) => (
        <section key={title}>
          <h2>{title}</h2>
          <div className="cards">
            {(plans ? planScreens : screens)
              .slice(Number(start), Number(end))
              .map((s, offset) => (
                <article key={s.id}>
                  <div className="miniature" aria-hidden inert>
                    {plans ? (
                      <PlanPreview index={Number(start) + offset} />
                    ) : (
                      <OperationsPreview index={Number(start) + offset} />
                    )}
                  </div>
                  <a href={s.route}>
                    <span>{s.number}</span>
                    {s.name}
                    <ArrowUpRight size={18} />
                  </a>
                  <p>{s.description}</p>
                </article>
              ))}
          </div>
        </section>
      ))}
    </main>
  );
}
function PlanPreview({ index }: { index: number }) {
  const s = planScreens[index];
  return <s.component id={s.id} />;
}
function OperationsPreview({ index }: { index: number }) {
  const s = screens[index];
  return <s.component id={s.id} />;
}
