import type { Meta, StoryObj } from "@storybook/react-vite";
import { PlanProgressCompact } from "../index";

/** Компактный индикатор расходов. */
const meta = {
  title: "Components/Планы/PlanProgressCompact",
  component: PlanProgressCompact,
  tags: ["autodocs"],
  args: { label: "Кафе и рестораны", limit: 8000, spent: 8500 },
  argTypes: {
    label: { control: "text" },
    limit: { control: "number" },
    spent: { control: "number" },
  },
  parameters: {
    layout: "padded",
    docs: { description: { component: "Компактный индикатор расходов." } },
  },
} satisfies Meta<typeof PlanProgressCompact>;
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
        <PlanProgressCompact {...args} {...{}} />
      </div>
    </div>
  ),
};
