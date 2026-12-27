import type { Meta, StoryObj } from "@storybook/react-vite";
import { PlanSegmentedControl } from "../index";

/** Выбор одного раздела или фильтра. */
const meta = {
  title: "Components/Выбор/PlanSegmentedControl",
  component: PlanSegmentedControl,
  tags: ["autodocs"],
  args: { selected: "Расходы" },
  argTypes: {
    selected: { control: "inline-radio", options: ["Расходы", "Поступления"] },
    onChange: { action: "onChange" },
  },
  parameters: {
    layout: "padded",
    docs: { description: { component: "Выбор одного раздела или фильтра." } },
  },
} satisfies Meta<typeof PlanSegmentedControl>;
export default meta;
type Story = StoryObj<typeof meta>;
/** Расходы */
export const Expenses: Story = {
  name: "Расходы",
  args: { selected: "Расходы" },
};
/** Поступления */
export const Receipts: Story = {
  name: "Поступления",
  args: { selected: "Поступления" },
};
/** Сравнение вариантов при одинаковых параметрах. */
export const AllVariants: Story = {
  name: "Все варианты",
  render: (args) => (
    <div className="matrix">
      <div>
        <small>Расходы</small>
        <PlanSegmentedControl {...args} {...{ selected: "Расходы" }} />
      </div>
      <div>
        <small>Поступления</small>
        <PlanSegmentedControl {...args} {...{ selected: "Поступления" }} />
      </div>
    </div>
  ),
};
