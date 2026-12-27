import type { Meta, StoryObj } from "@storybook/react-vite";
import { PeriodPicker } from "../index";

/** Выбор периода со стрелками. */
const meta = {
  title: "Components/Навигация/PeriodPicker",
  component: PeriodPicker,
  tags: ["autodocs"],
  args: { period: "Сентябрь" },
  argTypes: {
    period: { control: "text" },
    onPrev: { action: "onPrev" },
    onNext: { action: "onNext" },
    onClick: { action: "onClick" },
  },
  parameters: {
    layout: "padded",
    docs: { description: { component: "Выбор периода со стрелками." } },
  },
} satisfies Meta<typeof PeriodPicker>;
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
        <PeriodPicker {...args} {...{}} />
      </div>
    </div>
  ),
};
