import type { Meta, StoryObj } from "@storybook/react-vite";
import { PlanTableHeader } from "../index";

/** Заголовки числовых колонок. */
const meta = {
  title: "Components/Планы/PlanTableHeader",
  component: PlanTableHeader,
  tags: ["autodocs"],
  args: { plan: "План", fact: "Факт", balance: "Остаток" },
  argTypes: {
    plan: { control: "text" },
    fact: { control: "text" },
    balance: { control: "text" },
  },
  parameters: {
    layout: "padded",
    docs: { description: { component: "Заголовки числовых колонок." } },
  },
} satisfies Meta<typeof PlanTableHeader>;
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
        <PlanTableHeader {...args} {...{}} />
      </div>
    </div>
  ),
};
