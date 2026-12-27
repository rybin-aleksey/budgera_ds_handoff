import type { Meta, StoryObj } from "@storybook/react-vite";
import { Chevron } from "../index";

/** Направление раскрытия группы. */
const meta = {
  title: "Components/Действия/Chevron",
  component: Chevron,
  tags: ["autodocs"],
  args: { expanded: false },
  argTypes: { expanded: { control: "boolean" } },
  parameters: {
    layout: "padded",
    docs: { description: { component: "Направление раскрытия группы." } },
  },
} satisfies Meta<typeof Chevron>;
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
        <Chevron {...args} {...{ expanded: false }} />
      </div>
      <div>
        <small>expanded ✓</small>
        <Chevron {...args} {...{ expanded: true }} />
      </div>
    </div>
  ),
};
