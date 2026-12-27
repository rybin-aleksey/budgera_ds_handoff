import type { Meta, StoryObj } from "@storybook/react-vite";
import { ShowUnplanned } from "../index";

/** Раскрывает категории вне плана. */
const meta = {
  title: "Components/Действия/ShowUnplanned",
  component: ShowUnplanned,
  tags: ["autodocs"],
  args: { label: "Показать вне плана", expanded: false },
  argTypes: {
    label: { control: "text" },
    expanded: { control: "boolean" },
    onClick: { action: "onClick" },
  },
  parameters: {
    layout: "padded",
    docs: { description: { component: "Раскрывает категории вне плана." } },
  },
} satisfies Meta<typeof ShowUnplanned>;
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
        <ShowUnplanned {...args} {...{ expanded: false }} />
      </div>
      <div>
        <small>expanded ✓</small>
        <ShowUnplanned {...args} {...{ expanded: true }} />
      </div>
    </div>
  ),
};
