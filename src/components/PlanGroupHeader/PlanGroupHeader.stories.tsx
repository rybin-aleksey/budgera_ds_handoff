import type { Meta, StoryObj } from "@storybook/react-vite";
import { PlanGroupHeader } from "../index";

/** Итоги сворачиваемой группы. */
const meta = {
  title: "Components/Планы/PlanGroupHeader",
  component: PlanGroupHeader,
  tags: ["autodocs"],
  args: {
    label: "Обязательные расходы",
    limit: 44500,
    spent: 34980,
    expanded: true,
  },
  argTypes: {
    label: { control: "text" },
    limit: { control: "number" },
    spent: { control: "number" },
    expanded: { control: "boolean" },
    onClick: { action: "onClick" },
  },
  parameters: {
    layout: "padded",
    docs: { description: { component: "Итоги сворачиваемой группы." } },
  },
} satisfies Meta<typeof PlanGroupHeader>;
export default meta;
type Story = StoryObj<typeof meta>;
/** expanded – */
export const Default: Story = { name: "expanded –", args: { expanded: false } };
/** expanded ✓ */
export const Enabled: Story = { name: "expanded ✓", args: { expanded: true } };
/** Сравнение вариантов при одинаковых параметрах. */
export const AllVariants: Story = {
  name: "Все варианты",
  render: (args) => (
    <div className="matrix">
      <div>
        <small>expanded –</small>
        <PlanGroupHeader {...args} {...{ expanded: false }} />
      </div>
      <div>
        <small>expanded ✓</small>
        <PlanGroupHeader {...args} {...{ expanded: true }} />
      </div>
    </div>
  ),
};
