import { useState } from "react";
import {
  Notice,
  Dialog,
  LimitDialog,
  TransactionRow,
  PlanProgressCompact,
  Button,
} from "../components";
export default { title: "EdgeCases/States" };
function Retry({ plan = false }: { plan?: boolean }) {
  const [status, set] = useState("");
  if (status)
    return (
      <div className="demo-surface bg-stack">
        <output>{status}</output>
        <Button label="Повторить пример" onClick={() => set("")} />
      </div>
    );
  return plan ? (
    <Dialog
      onClose={() => set("Окно закрыто")}
      onConfirm={() => set("План сохранён")}
    />
  ) : (
    <Notice
      title="Не удалось обновить счёт"
      description="Показаны ранее загруженные операции. Обновите счёт, чтобы проверить новые."
      action="Обновить счёт"
      onClick={() => set("Счёт обновлён")}
    />
  );
}
export const LoadError = {
  name: "Операции · сбой загрузки",
  render: () => <Retry />,
};
export const SaveError = {
  name: "Планы · сбой сохранения",
  render: () => <Retry plan />,
};
export const Empty = {
  name: "Операции · пустой результат",
  render: () => (
    <Notice
      title="Операций не найдено"
      description="За выбранный период на этих счетах нет непроверенных операций."
      action="Сбросить даты и счета"
    />
  ),
};
export const Invalid = {
  name: "Планы · превышение доступной суммы",
  render: () => <LimitDialog amount={3000} />,
};
export const LongLabels = {
  name: "Длинные названия и перерасход",
  render: () => (
    <div className="demo-surface bg-stack">
      <TransactionRow
        label="Обслуживание квартиры и коммунальные платежи за сентябрь"
        amount={35000}
      />
      <PlanProgressCompact label="Отдых и развлечения для всей семьи в выходные дни" />
    </div>
  ),
};
