import type { Meta, StoryObj } from "@storybook/react-vite";
import { TransactionRow } from "../index";

/** Операция с категорией, счётом и суммой. */
const meta = {
  title: "Components/Операции/TransactionRow",
  component: TransactionRow,
  tags: ["autodocs"],
  args: {
    state: "pending",
    label: "Продукты",
    account: "# Наличные",
    amount: 2348,
  },
  argTypes: {
    state: {
      control: "inline-radio",
      options: ["pending", "selected", "income", "reviewed"],
    },
    label: { control: "text" },
    account: { control: "text" },
    amount: { control: "number" },
    onClick: { action: "onClick" },
    onMark: { action: "onMark" },
  },
  parameters: {
    layout: "padded",
    docs: {
      description: { component: "Операция с категорией, счётом и суммой." },
    },
  },
} satisfies Meta<typeof TransactionRow>;
export default meta;
type Story = StoryObj<typeof meta>;
/** pending */
export const Pending: Story = { name: "pending", args: { state: "pending" } };
/** selected */
export const Selected: Story = {
  name: "selected",
  args: { state: "selected" },
};
/** income · Доход */
export const Income: Story = {
  name: "income · Доход",
  args: { state: "income", label: "Доход" },
};
/** reviewed */
export const Reviewed: Story = {
  name: "reviewed",
  args: { state: "reviewed" },
};
/** Сравнение вариантов при одинаковых параметрах. */
export const AllVariants: Story = {
  name: "Все варианты",
  render: (args) => (
    <div className="matrix">
      <div>
        <small>pending</small>
        <TransactionRow {...args} {...{ state: "pending" }} />
      </div>
      <div>
        <small>selected</small>
        <TransactionRow {...args} {...{ state: "selected" }} />
      </div>
      <div>
        <small>income · Доход</small>
        <TransactionRow {...args} {...{ state: "income", label: "Доход" }} />
      </div>
      <div>
        <small>reviewed</small>
        <TransactionRow {...args} {...{ state: "reviewed" }} />
      </div>
    </div>
  ),
};
