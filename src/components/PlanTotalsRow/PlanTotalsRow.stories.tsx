import type { Meta, StoryObj } from "@storybook/react-vite";
import { PlanTotalsRow } from "../index";

/** Сумма по плану, факт и остаток. */
const meta = {
  title: "Components/Планы/PlanTotalsRow",
  component: PlanTotalsRow,
  tags: ["autodocs"],
  args: { label: "Итого", limit: 19000, spent: 14400 },
  argTypes: {
    label: { control: "text" },
    limit: { control: "number" },
    spent: { control: "number" },
  },
  parameters: {
    layout: "padded",
    docs: { description: { component: "Сумма по плану, факт и остаток." } },
  },
} satisfies Meta<typeof PlanTotalsRow>;
export default meta;
type Story = StoryObj<typeof meta>;
/** Основной вид */
export const Default: Story = { name: "Основной вид", args: {} };
/** Сравнение вариантов при одинаковых параметрах. */
export const AllVariants: Story = {
  name: "Все варианты",
  render: (args) => (
    <div className="matrix">
      <div>
        <small>Основной вид</small>
        <PlanTotalsRow {...args} {...{}} />
      </div>
    </div>
  ),
};
