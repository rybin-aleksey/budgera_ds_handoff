import type { Meta, StoryObj } from "@storybook/react-vite";
import { PlanTable } from "../index";

/** Расходы по категориям с итогом. */
const meta = {
  title: "Components/Планы/PlanTable",
  component: PlanTable,
  tags: ["autodocs"],
  args: { showAction: true, action: "Показать вне плана" },
  argTypes: {
    showAction: { control: "boolean" },
    action: { control: "text" },
    onClick: { action: "onClick" },
  },
  parameters: {
    layout: "padded",
    docs: { description: { component: "Расходы по категориям с итогом." } },
  },
} satisfies Meta<typeof PlanTable>;
export default meta;
type Story = StoryObj<typeof meta>;
/** showAction – */
export const Default: Story = {
  name: "showAction –",
  args: { showAction: false },
};
/** showAction ✓ */
export const Enabled: Story = {
  name: "showAction ✓",
  args: { showAction: true },
};
/** Сравнение вариантов при одинаковых параметрах. */
export const AllVariants: Story = {
  name: "Все варианты",
  render: (args) => (
    <div className="matrix">
      <div>
        <small>showAction –</small>
        <PlanTable {...args} {...{ showAction: false }} />
      </div>
      <div>
        <small>showAction ✓</small>
        <PlanTable {...args} {...{ showAction: true }} />
      </div>
    </div>
  ),
};
