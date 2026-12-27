import type { Meta, StoryObj } from "@storybook/react-vite";
import { ChartCard } from "../index";

/** Подсказка при выборе периода на графике. */
const meta = {
  title: "Components/Планы/ChartCard",
  component: ChartCard,
  tags: ["autodocs"],
  args: {
    message: "Выберите период на графике, чтобы увидеть совершённые операции",
  },
  argTypes: { message: { control: "text" } },
  parameters: {
    layout: "padded",
    docs: {
      description: { component: "Подсказка при выборе периода на графике." },
    },
  },
} satisfies Meta<typeof ChartCard>;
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
        <ChartCard {...args} {...{}} />
      </div>
    </div>
  ),
};
