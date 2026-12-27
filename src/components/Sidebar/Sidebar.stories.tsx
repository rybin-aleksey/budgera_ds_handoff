import type { Meta, StoryObj } from "@storybook/react-vite";
import { Sidebar } from "../index";

/** Разделы операций и планов. */
const meta = {
  title: "Components/Навигация/Sidebar",
  component: Sidebar,
  tags: ["autodocs"],
  args: { active: "operations" },
  argTypes: {
    active: { control: "inline-radio", options: ["operations", "plans"] },
    onChange: { action: "onChange" },
    onAdd: { action: "onAdd" },
    onSettings: { action: "onSettings" },
  },
  parameters: {
    layout: "padded",
    docs: { description: { component: "Разделы операций и планов." } },
  },
} satisfies Meta<typeof Sidebar>;
export default meta;
type Story = StoryObj<typeof meta>;
/** operations */
export const Operations: Story = {
  name: "operations",
  args: { active: "operations" },
};
/** plans */
export const Plans: Story = { name: "plans", args: { active: "plans" } };
/** Сравнение вариантов при одинаковых параметрах. */
export const AllVariants: Story = {
  name: "Все варианты",
  render: (args) => (
    <div className="matrix">
      <div>
        <small>operations</small>
        <Sidebar {...args} {...{ active: "operations" }} />
      </div>
      <div>
        <small>plans</small>
        <Sidebar {...args} {...{ active: "plans" }} />
      </div>
    </div>
  ),
};
