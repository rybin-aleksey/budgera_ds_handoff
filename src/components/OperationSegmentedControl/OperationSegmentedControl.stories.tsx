import type { Meta, StoryObj } from "@storybook/react-vite";
import { OperationSegmentedControl } from "../index";

/** Выбор одного раздела или фильтра. */
const meta = {
  title: "Components/Выбор/OperationSegmentedControl",
  component: OperationSegmentedControl,
  tags: ["autodocs"],
  args: { selected: "Расход" },
  argTypes: {
    selected: {
      control: "inline-radio",
      options: ["Расход", "Доход", "Перевод", "Долг"],
    },
    onChange: { action: "onChange" },
  },
  parameters: {
    layout: "padded",
    docs: { description: { component: "Выбор одного раздела или фильтра." } },
  },
} satisfies Meta<typeof OperationSegmentedControl>;
export default meta;
type Story = StoryObj<typeof meta>;
/** Расход */
export const Expense: Story = { name: "Расход", args: { selected: "Расход" } };
/** Доход */
export const Income: Story = { name: "Доход", args: { selected: "Доход" } };
/** Перевод */
export const Transfer: Story = {
  name: "Перевод",
  args: { selected: "Перевод" },
};
/** Долг */
export const Debt: Story = { name: "Долг", args: { selected: "Долг" } };
/** Сравнение вариантов при одинаковых параметрах. */
export const AllVariants: Story = {
  name: "Все варианты",
  render: (args) => (
    <div className="matrix">
      <div>
        <small>Расход</small>
        <OperationSegmentedControl {...args} {...{ selected: "Расход" }} />
      </div>
      <div>
        <small>Доход</small>
        <OperationSegmentedControl {...args} {...{ selected: "Доход" }} />
      </div>
      <div>
        <small>Перевод</small>
        <OperationSegmentedControl {...args} {...{ selected: "Перевод" }} />
      </div>
      <div>
        <small>Долг</small>
        <OperationSegmentedControl {...args} {...{ selected: "Долг" }} />
      </div>
    </div>
  ),
};
