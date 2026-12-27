import type { Meta, StoryObj } from "@storybook/react-vite";
import { PlanProgressRow } from "../index";

/** Прогресс расходов относительно лимита. */
const meta = {
  title: "Components/Планы/PlanProgressRow",
  component: PlanProgressRow,
  tags: ["autodocs"],
  args: { label: "Кафе и рестораны", limit: 8000, spent: 8500 },
  argTypes: {
    label: { control: "text" },
    limit: { control: "number" },
    spent: { control: "number" },
  },
  parameters: {
    layout: "padded",
    docs: {
      description: { component: "Прогресс расходов относительно лимита." },
    },
  },
} satisfies Meta<typeof PlanProgressRow>;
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
        <PlanProgressRow {...args} {...{}} />
      </div>
    </div>
  ),
};
