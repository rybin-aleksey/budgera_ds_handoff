import type { Meta, StoryObj } from "@storybook/react-vite";
import { AmountField } from "../index";

/** Ввод суммы лимита с проверкой. */
const meta = {
  title: "Components/Формы/AmountField",
  component: AmountField,
  tags: ["autodocs"],
  args: { label: "Лимит", value: 8000, error: "" },
  argTypes: {
    label: { control: "text" },
    value: { control: "number" },
    error: { control: "text" },
    onChange: { action: "onChange" },
  },
  parameters: {
    layout: "padded",
    docs: { description: { component: "Ввод суммы лимита с проверкой." } },
  },
} satisfies Meta<typeof AmountField>;
export default meta;
type Story = StoryObj<typeof meta>;
/** Основной вид */
export const Default: Story = { name: "Основной вид", args: {} };
/** 0 · Введите сумму больше 0 ₽ */
export const Invalid: Story = {
  name: "0 · Введите сумму больше 0 ₽",
  args: { value: 0, error: "Введите сумму больше 0 ₽" },
};
/** Сравнение вариантов при одинаковых параметрах. */
export const AllVariants: Story = {
  name: "Все варианты",
  render: (args) => (
    <div className="matrix">
      <div>
        <small>Основной вид</small>
        <AmountField {...args} {...{}} />
      </div>
      <div>
        <small>0 · Введите сумму больше 0 ₽</small>
        <AmountField
          {...args}
          {...{ value: 0, error: "Введите сумму больше 0 ₽" }}
        />
      </div>
    </div>
  ),
};
