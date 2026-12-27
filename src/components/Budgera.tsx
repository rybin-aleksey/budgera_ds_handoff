import {
  Copy,
  Undo2,
  Ellipsis,
  Settings,
  ArrowLeft,
  Plus,
  X,
  Calendar,
  ArrowLeftRight,
  ChartColumn,
  Filter,
  Trash2,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Check,
  Wallet,
  Coffee,
  ShoppingBasket,
  ChartNoAxesCombined,
  House,
  Smartphone,
  Shirt,
  Tag,
} from "lucide-react";
import "../tokens/index.css";
import "./ui.css";
const icons = {
  settings: Settings,
  back: ArrowLeft,
  plus: Plus,
  close: X,
  calendar: Calendar,
  operations: ArrowLeftRight,
  plans: ChartColumn,
  filter: Filter,
  delete: Trash2,
};
export const plans = [
  { label: "Квартира (дом)", limit: 45000, spent: 35000, group: "fixed" },
  { label: "Продукты", limit: 18000, spent: 14000, group: "fixed" },
  { label: "Мобильный телефон", limit: 1500, spent: 980, group: "fixed" },
  { label: "Кафе и рестораны", limit: 8000, spent: 8500, group: "flexible" },
  { label: "Одежда", limit: 6000, spent: 4900, group: "flexible" },
  { label: "Сервисы", limit: 5000, spent: 1000, group: "flexible" },
];
const sum = (rows: typeof plans, k: "spent" | "limit") =>
  rows.reduce((n, r) => n + r[k], 0);
function Money({
  value,
  warn,
  signed,
}: {
  value: number;
  warn?: boolean;
  signed?: boolean;
}) {
  return (
    <span
      className={
        "money " +
        (warn && value < 0 ? "negative" : signed && value > 0 ? "positive" : "")
      }
    >
      {signed && value > 0 ? "＋" : ""}
      {value.toLocaleString("ru-RU")} ₽
    </span>
  );
}
function CategoryIcon({ label }: { label: string }) {
  const Icon = label.startsWith("Кафе")
    ? Coffee
    : label === "Продукты"
      ? ShoppingBasket
      : label === "Одежда"
        ? Shirt
        : label.startsWith("Квартира")
          ? House
          : label.startsWith("Мобильный")
            ? Smartphone
            : Tag;
  return (
    <span className="round">
      <Icon />
    </span>
  );
}
function Progress({ limit, spent }: { limit: number; spent: number }) {
  return (
    <progress
      aria-label="Израсходовано"
      className={spent > limit ? "over" : ""}
      max={Math.max(1, limit)}
      value={Math.max(0, spent)}
    />
  );
}
function Segments({
  items,
  selected,
  onChange,
}: {
  items: string[];
  selected: string;
  onChange?: (s: string) => void;
}) {
  return (
    <div className="bg-segments">
      {items.map((s) => (
        <button
          key={s}
          aria-pressed={s === selected}
          onClick={() => onChange?.(s)}
        >
          {s}
        </button>
      ))}
    </div>
  );
}
/** Кнопка с подписью высотой 44 px. */
export function Button({
  variant = "primary",
  label = "Сохранить",
  disabled = false,
  onClick,
}: {
  variant?: "primary" | "copy" | "refund";
  label?: string;
  disabled?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      className={"bg-btn " + variant}
      disabled={disabled}
      onClick={onClick}
    >
      {variant === "copy" ? <Copy /> : variant === "refund" ? <Undo2 /> : null}
      {label}
    </button>
  );
}

/** Действие с доступным именем и сменным значком. */
export function IconButton({
  size = "32x32",
  icon = "settings",
  label = "Настройки",
  onClick,
}: {
  size?:
    | "32x32"
    | "28x28"
    | "42x42"
    | "42x42-selected"
    | "42x42-accent"
    | "56x42"
    | "50x36"
    | "36x36"
    | "24x24"
    | "48x36"
    | "28x28-calendar";
  icon?:
    | "settings"
    | "back"
    | "plus"
    | "close"
    | "calendar"
    | "operations"
    | "plans"
    | "filter"
    | "delete";
  label?: string;
  onClick?: () => void;
}) {
  const [width, height] = size.split("-")[0].split("x").map(Number);
  const Icon = icons[size.endsWith("calendar") ? "calendar" : icon];
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={"bg-icon " + size.split("-")[1]}
      style={{ width, height }}
      onClick={onClick}
    >
      <Icon />
    </button>
  );
}

/** Значок меню дополнительных действий. */
export function MoreIcon() {
  return <Ellipsis aria-label="Ещё" />;
}

/** Направление раскрытия группы. */
export function Chevron({ expanded = false }: { expanded?: boolean }) {
  return <ChevronDown className={expanded ? "turned" : ""} aria-hidden />;
}

/** Раскрывает категории вне плана. */
export function ShowUnplanned({
  label = "Показать вне плана",
  expanded = false,
  onClick,
}: {
  label?: string;
  expanded?: boolean;
  onClick?: () => void;
}) {
  return (
    <button className="bg-link" onClick={onClick} aria-expanded={expanded}>
      {label}
      <Chevron expanded={expanded} />
    </button>
  );
}

/** Переключатель уведомлений. */
export function Switcher({
  isActive = false,
  label = "Уведомить о приближении к лимиту",
  onChange,
}: {
  isActive?: boolean;
  label?: string;
  onChange?: (value: boolean) => void;
}) {
  return (
    <button
      className="bg-toggle"
      role="switch"
      aria-checked={isActive}
      aria-label={label}
      onClick={() => onChange?.(!isActive)}
    >
      <i />
    </button>
  );
}

/** Отметка проверки операции. */
export function ReviewMark({
  isMarked = false,
  onChange,
}: {
  isMarked?: boolean;
  onChange?: (value: boolean) => void;
}) {
  return (
    <button
      className="bg-mark"
      aria-label="Проверено"
      aria-pressed={isMarked}
      onClick={() => onChange?.(!isMarked)}
    >
      <Check />
    </button>
  );
}

/** Категория в рекомендациях и общем списке. */
export function CategoryTile({
  group = "recommended",
  label = "Продукты",
  selected = false,
  onClick,
}: {
  group?: "recommended" | "all";
  label?: string;
  selected?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      className={"bg-tile " + group}
      aria-pressed={selected}
      onClick={onClick}
    >
      <CategoryIcon label={label} />
      {label}
    </button>
  );
}

/** Выбор одного раздела или фильтра. */
export function OperationSegmentedControl({
  selected = "Расход",
  onChange,
}: {
  selected?: "Расход" | "Доход" | "Перевод" | "Долг";
  onChange?: (value: string) => void;
}) {
  return (
    <Segments
      items={["Расход", "Доход", "Перевод", "Долг"]}
      selected={selected}
      onChange={onChange}
    />
  );
}

/** Выбор одного раздела или фильтра. */
export function PlanSegmentedControl({
  selected = "Расходы",
  onChange,
}: {
  selected?: "Расходы" | "Поступления";
  onChange?: (value: string) => void;
}) {
  return (
    <Segments
      items={["Расходы", "Поступления"]}
      selected={selected}
      onChange={onChange}
    />
  );
}

/** Выбор одного раздела или фильтра. */
export function ReviewFilterChips({
  selected = "Все",
  onChange,
}: {
  selected?: "Все" | "Не проверены";
  onChange?: (value: string) => void;
}) {
  return (
    <Segments
      items={["Все", "Не проверены"]}
      selected={selected}
      onChange={onChange}
    />
  );
}

/** Операция с категорией, счётом и суммой. */
export function TransactionRow({
  state = "pending",
  label = "Продукты",
  account = "# Наличные",
  amount = 2348,
  onClick,
  onMark,
}: {
  state?: "pending" | "selected" | "income" | "reviewed";
  label?: string;
  account?: string;
  amount?: number;
  onClick?: () => void;
  onMark?: () => void;
}) {
  return (
    <div className={"bg-transaction " + state}>
      <ReviewMark isMarked={state === "reviewed"} onChange={onMark} />
      <button className="bg-row grow" onClick={onClick}>
        <CategoryIcon label={label} />
        <span className="grow">
          {label}
          <small>{account}</small>
        </span>
        <Money
          value={state === "income" ? Math.abs(amount) : -Math.abs(amount)}
          signed
        />
      </button>
    </div>
  );
}

/** Итог операций за день. */
export function DayHeader({
  type = "positive",
  date = "пн, 21 сентября, Вчера",
  amount = 81222,
}: {
  type?: "positive" | "negative";
  date?: string;
  amount?: number;
}) {
  return (
    <div className="bg-row bg-day">
      <span className="grow">{date}</span>
      <Money value={type === "positive" ? amount : -amount} signed />
    </div>
  );
}

/** Выбор периода со стрелками. */
export function PeriodPicker({
  period = "Сентябрь",
  onPrev,
  onNext,
  onClick,
}: {
  period?: string;
  onPrev?: () => void;
  onNext?: () => void;
  onClick?: () => void;
}) {
  return (
    <div className="bg-row picker">
      <button aria-label="Предыдущий период" onClick={onPrev}>
        <ChevronLeft />
      </button>
      <button className="grow" onClick={onClick}>
        {period}
      </button>
      <button aria-label="Следующий период" onClick={onNext}>
        <ChevronRight />
      </button>
    </div>
  );
}

/** Разделы операций и планов. */
export function Sidebar({
  active = "operations",
  onChange,
  onAdd,
  onSettings,
}: {
  active?: "operations" | "plans";
  onChange?: (value: string) => void;
  onAdd?: () => void;
  onSettings?: () => void;
}) {
  return (
    <nav className="bg-nav" aria-label="Разделы">
      <span className="brand">
        <Wallet />
      </span>
      {(["operations", "plans"] as const).map((id, i) => (
        <IconButton
          key={id}
          icon={id}
          label={i ? "Планы" : "Операции"}
          size={active === id ? "42x42-selected" : "42x42"}
          onClick={() => onChange?.(id)}
        />
      ))}
      <IconButton
        size="42x42-accent"
        icon="plus"
        label="Добавить"
        onClick={onAdd}
      />
      <span className="grow" />
      <IconButton onClick={onSettings} />
    </nav>
  );
}

/** Заголовок окна с закрытием. */
export function DialogHeader({
  title = "Лимит категории",
  onClose,
}: {
  title?: string;
  onClose?: () => void;
}) {
  return (
    <header className="bg-row bg-dialog-head">
      <span className="grow">{title}</span>
      <IconButton size="24x24" label="Закрыть" icon="close" onClick={onClose} />
    </header>
  );
}

/** Действия с выбранной операцией. */
export function OperationHeader({
  title = "Операция",
  onBack,
  onCopy,
  onRefund,
  onDelete,
}: {
  title?: string;
  onBack?: () => void;
  onCopy?: () => void;
  onRefund?: () => void;
  onDelete?: () => void;
}) {
  return (
    <header className="bg-row bg-operation">
      <IconButton label="Назад" icon="back" onClick={onBack} />
      <span className="grow">{title}</span>
      <Button variant="copy" label="Копировать" onClick={onCopy} />
      <Button variant="refund" label="Это возврат" onClick={onRefund} />
      <IconButton label="Удалить" icon="delete" onClick={onDelete} />
    </header>
  );
}

/** Категория, план, факт и остаток. */
export function PlanCategoryRow({
  layout = "default",
  label = "Кафе и рестораны",
  limit = 8000,
  spent = 8500,
  onClick,
}: {
  layout?: "default" | "empty";
  label?: string;
  limit?: number;
  spent?: number;
  onClick?: () => void;
}) {
  return (
    <button className="bg-grid" onClick={onClick}>
      <span className="bg-row">
        <CategoryIcon label={label} />
        {label}
      </span>
      <Money value={layout === "empty" ? 0 : limit} />
      <Money value={layout === "empty" ? 0 : spent} />
      <Money value={layout === "empty" ? 0 : limit - spent} warn />
      <ChevronRight />
    </button>
  );
}

/** Итоги сворачиваемой группы. */
export function PlanGroupHeader({
  label = "Обязательные расходы",
  limit = 44500,
  spent = 34980,
  expanded = true,
  onClick,
}: {
  label?: string;
  limit?: number;
  spent?: number;
  expanded?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      className="bg-grid groupHead"
      onClick={onClick}
      aria-expanded={expanded}
    >
      <span className="bg-row">
        <Chevron expanded={expanded} />
        {label}
      </span>
      <Money value={limit} />
      <Money value={spent} />
      <Money value={limit - spent} warn />
    </button>
  );
}

/** Группа фиксированных или гибких расходов. */
export function PlanGroup({
  type = "fixed",
  expanded = true,
  onToggle,
  onSelect,
}: {
  type?: "fixed" | "flexible";
  expanded?: boolean;
  onToggle?: () => void;
  onSelect?: (value: string) => void;
}) {
  const rows = plans.filter((r) => r.group === type);
  return (
    <section>
      <PlanGroupHeader
        label={
          type === "fixed" ? "Обязательные расходы" : "Необязательные расходы"
        }
        expanded={expanded}
        limit={sum(rows, "limit")}
        spent={sum(rows, "spent")}
        onClick={onToggle}
      />
      {expanded &&
        rows.map((r) => (
          <PlanCategoryRow
            key={r.label}
            {...r}
            onClick={() => onSelect?.(r.label)}
          />
        ))}
    </section>
  );
}

/** Подсказка при выборе периода на графике. */
export function ChartCard({
  message = "Выберите период на графике, чтобы увидеть совершённые операции",
}: {
  message?: string;
}) {
  return (
    <div className="bg-chart">
      <ChartNoAxesCombined />
      {message}
    </div>
  );
}

/** Заголовки числовых колонок. */
export function PlanTableHeader({
  plan = "План",
  fact = "Факт",
  balance = "Остаток",
}: {
  plan?: string;
  fact?: string;
  balance?: string;
}) {
  return (
    <div className="bg-grid bg-day">
      <span>Расходы</span>
      <span>{plan}</span>
      <span>{fact}</span>
      <span>{balance}</span>
    </div>
  );
}

/** Прогресс расходов относительно лимита. */
export function PlanProgressRow({
  label = "Кафе и рестораны",
  limit = 8000,
  spent = 8500,
}: {
  label?: string;
  limit?: number;
  spent?: number;
}) {
  return (
    <div>
      <PlanCategoryRow {...{ label, limit, spent }} />
      <Progress limit={limit} spent={spent} />
    </div>
  );
}

/** Компактный индикатор расходов. */
export function PlanProgressCompact({
  label = "Кафе и рестораны",
  limit = 8000,
  spent = 8500,
}: {
  label?: string;
  limit?: number;
  spent?: number;
}) {
  return (
    <div className="bg-stack compact">
      <div className="bg-row">
        <span className="grow">{label}</span>
        <Money value={spent} /> из <Money value={limit} />
      </div>
      <Progress limit={limit} spent={spent} />
    </div>
  );
}

/** Сумма по плану, факт и остаток. */
export function PlanTotalsRow({
  label = "Итого",
  limit = 19000,
  spent = 14400,
}: {
  label?: string;
  limit?: number;
  spent?: number;
}) {
  return (
    <div className="bg-grid groupHead">
      <span>{label}</span>
      <Money value={limit} />
      <Money value={spent} />
      <Money value={limit - spent} warn />
    </div>
  );
}

/** Расходы по категориям с итогом. */
export function PlanTable({
  showAction = true,
  action = "Показать вне плана",
  onClick,
}: {
  showAction?: boolean;
  action?: string;
  onClick?: () => void;
}) {
  return (
    <section>
      <PlanTableHeader />
      {plans.map((r) => (
        <PlanProgressRow key={r.label} {...r} />
      ))}
      <PlanTotalsRow limit={sum(plans, "limit")} spent={sum(plans, "spent")} />
      {showAction && <ShowUnplanned label={action} onClick={onClick} />}
    </section>
  );
}

/** Ввод суммы лимита с проверкой. */
export function AmountField({
  label = "Лимит",
  value = 8000,
  error = "",
  onChange,
}: {
  label?: string;
  value?: number;
  error?: string;
  onChange?: (value: number) => void;
}) {
  return (
    <label className="bg-field">
      {label}
      <input
        aria-invalid={!!error}
        type="number"
        step="any"
        value={Number.isFinite(value) ? value : ""}
        onChange={(e) => onChange?.(e.target.valueAsNumber)}
      />
      {error && <small role="alert">{error}</small>}
    </label>
  );
}

/** Пустое состояние или повтор действия после ошибки. */
export function Notice({
  title = "Сервер не ответил",
  description = "Проверьте статус плана перед повторной отправкой. Настройки остались в форме.",
  action = "Проверить статус",
  onClick,
}: {
  title?: string;
  description?: string;
  action?: string;
  onClick?: () => void;
}) {
  return (
    <section className="bg-notice">
      <strong>{title}</strong>
      <p>{description}</p>
      <Button label={action} onClick={onClick} />
    </section>
  );
}

/** Окно с сообщением и основным действием. */
export function Dialog({
  title = "Сбой сохранения",
  heading = "Сервер не ответил",
  description = "Проверьте статус плана перед повторной отправкой. Настройки остались в форме.",
  action = "Проверить статус",
  onClose,
  onConfirm,
}: {
  title?: string;
  heading?: string;
  description?: string;
  action?: string;
  onClose?: () => void;
  onConfirm?: () => void;
}) {
  return (
    <section className="bg-dialog" role="dialog" aria-label={title}>
      <DialogHeader title={title} onClose={onClose} />
      <Notice
        title={heading}
        description={description}
        action={action}
        onClick={onConfirm}
      />
    </section>
  );
}

/** Перенос из другой категории или изменение лимита. */
export function LimitDialog({
  mode = "Перенести лимит",
  category = "Кафе и рестораны",
  limit = 8000,
  amount = 500,
  available = 2500,
  onMode,
  onAmount,
  onClose,
  onConfirm,
}: {
  mode?: "Перенести лимит" | "Изменить лимит";
  category?: string;
  limit?: number;
  amount?: number;
  available?: number;
  onMode?: (value: string) => void;
  onAmount?: (value: number) => void;
  onClose?: () => void;
  onConfirm?: () => void;
}) {
  const transfer = mode === "Перенести лимит";
  const error = !(amount > 0)
    ? "Введите сумму больше 0 ₽"
    : transfer && amount > available
      ? "Доступно " + available.toLocaleString("ru-RU") + " ₽"
      : "";
  return (
    <section
      className="bg-dialog wide"
      role="dialog"
      aria-label="Лимит категории"
    >
      <DialogHeader title="Лимит категории" onClose={onClose} />
      <Segments
        items={["Перенести лимит", "Изменить лимит"]}
        selected={mode}
        onChange={onMode}
      />
      {transfer && (
        <div>
          Из какой категории
          <small>
            Развлечения · Доступно <Money value={available} />
          </small>
        </div>
      )}
      <AmountField
        label={transfer ? "Сумма переноса" : "Новый лимит"}
        value={amount}
        onChange={onAmount}
        error={error}
      />
      <div className="summary">
        {category} · <Money value={limit} /> →{" "}
        <Money value={error ? limit : transfer ? limit + amount : amount} />
        {transfer && (
          <small>
            Развлечения · <Money value={available + 1500} /> →{" "}
            <Money value={available + 1500 - (error ? 0 : amount)} />
          </small>
        )}
      </div>
      <div className="bg-row actions">
        <Button variant="refund" label="Отмена" onClick={onClose} />
        <Button
          label={transfer ? "Перенести" : "Сохранить"}
          disabled={!!error}
          onClick={onConfirm}
        />
      </div>
    </section>
  );
}
