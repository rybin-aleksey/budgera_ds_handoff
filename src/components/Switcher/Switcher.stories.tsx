import type { Meta, StoryObj } from "@storybook/react-vite";
import { Switcher } from "../index";

/** Переключатель уведомлений. */
const meta = {
  title: "Components/Выбор/Switcher",
  component: Switcher,
  tags: ["autodocs"],
  args: { isActive: false, label: "Уведомить о приближении к лимиту" },
  argTypes: {
    isActive: { control: "boolean" },
    label: { control: "text" },
    onChange: { action: "onChange" },
  },
  parameters: {
    layout: "padded",
    docs: { description: { component: "Переключатель уведомлений." } },
  },
} satisfies Meta<typeof Switcher>;
export default meta;
type Story = StoryObj<typeof meta>;
/** isActive – */
export const Default: Story = { name: "isActive –", args: { isActive: false } };
/** isActive ✓ */
export const Enabled: Story = { name: "isActive ✓", args: { isActive: true } };
/** Сравнение вариантов при одинаковых параметрах. */
export const AllVariants: Story = {
  name: "Все варианты",
  render: (args) => (
    <div className="matrix">
      <div>
        <small>isActive –</small>
        <Switcher {...args} {...{ isActive: false }} />
      </div>
      <div>
        <small>isActive ✓</small>
        <Switcher {...args} {...{ isActive: true }} />
      </div>
    </div>
  ),
};
