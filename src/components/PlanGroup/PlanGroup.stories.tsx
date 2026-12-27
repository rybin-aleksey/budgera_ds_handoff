import type { Meta, StoryObj } from "@storybook/react-vite";
import { PlanGroup } from "../index";

/** Группа фиксированных или гибких расходов. */
const meta = {
  title: "Components/Планы/PlanGroup",
  component: PlanGroup,
  tags: ["autodocs"],
  args: { type: "fixed", expanded: true },
  argTypes: {
    type: { control: "inline-radio", options: ["fixed", "flexible"] },
    expanded: { control: "boolean" },
    onToggle: { action: "onToggle" },
    onSelect: { action: "onSelect" },
  },
  parameters: {
    layout: "padded",
    docs: {
      description: { component: "Группа фиксированных или гибких расходов." },
    },
  },
} satisfies Meta<typeof PlanGroup>;
export default meta;
type Story = StoryObj<typeof meta>;
/** fixed · expanded – */
export const Fixed: Story = {
  name: "fixed · expanded –",
  args: { type: "fixed", expanded: false },
};
/** fixed · expanded ✓ */
export const FixedExpanded: Story = {
  name: "fixed · expanded ✓",
  args: { type: "fixed", expanded: true },
};
/** flexible · expanded – */
export const Flexible: Story = {
  name: "flexible · expanded –",
  args: { type: "flexible", expanded: false },
};
/** flexible · expanded ✓ */
export const FlexibleExpanded: Story = {
  name: "flexible · expanded ✓",
  args: { type: "flexible", expanded: true },
};
/** Сравнение вариантов при одинаковых параметрах. */
export const AllVariants: Story = {
  name: "Все варианты",
  render: (args) => (
    <div className="matrix">
      <div>
        <small>fixed · expanded –</small>
        <PlanGroup {...args} {...{ type: "fixed", expanded: false }} />
      </div>
      <div>
        <small>fixed · expanded ✓</small>
        <PlanGroup {...args} {...{ type: "fixed", expanded: true }} />
      </div>
      <div>
        <small>flexible · expanded –</small>
        <PlanGroup {...args} {...{ type: "flexible", expanded: false }} />
      </div>
      <div>
        <small>flexible · expanded ✓</small>
        <PlanGroup {...args} {...{ type: "flexible", expanded: true }} />
      </div>
    </div>
  ),
};
