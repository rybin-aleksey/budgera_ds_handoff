import type { Meta, StoryObj } from "@storybook/react-vite";
import { LimitDialog } from "../index";

/** Перенос из другой категории или изменение лимита. */
const meta = {
  title: "Components/Диалоги/LimitDialog",
  component: LimitDialog,
  tags: ["autodocs"],
  args: {
    mode: "Перенести лимит",
    category: "Кафе и рестораны",
    limit: 8000,
    amount: 500,
    available: 2500,
  },
  argTypes: {
    mode: {
      control: "inline-radio",
      options: ["Перенести лимит", "Изменить лимит"],
    },
    category: { control: "text" },
    limit: { control: "number" },
    amount: { control: "number" },
    available: { control: "number" },
    onMode: { action: "onMode" },
    onAmount: { action: "onAmount" },
    onClose: { action: "onClose" },
    onConfirm: { action: "onConfirm" },
  },
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: "Перенос из другой категории или изменение лимита.",
      },
    },
  },
} satisfies Meta<typeof LimitDialog>;
export default meta;
type Story = StoryObj<typeof meta>;
/** Перенести лимит */
export const Move: Story = {
  name: "Перенести лимит",
  args: { mode: "Перенести лимит" },
};
/** Изменить лимит · 9000 */
export const Change: Story = {
  name: "Изменить лимит · 9000",
  args: { mode: "Изменить лимит", amount: 9000 },
};
/** Сравнение вариантов при одинаковых параметрах. */
export const AllVariants: Story = {
  name: "Все варианты",
  render: (args) => (
    <div className="matrix">
      <div>
        <small>Перенести лимит</small>
        <LimitDialog {...args} {...{ mode: "Перенести лимит" }} />
      </div>
      <div>
        <small>Изменить лимит · 9000</small>
        <LimitDialog {...args} {...{ mode: "Изменить лимит", amount: 9000 }} />
      </div>
    </div>
  ),
};
