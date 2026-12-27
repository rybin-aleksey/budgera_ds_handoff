import type { Meta, StoryObj } from "@storybook/react-vite";
import { MoreIcon } from "../index";

/** Значок меню дополнительных действий. */
const meta = {
  title: "Components/Действия/MoreIcon",
  component: MoreIcon,
  tags: ["autodocs"],
  args: {},
  argTypes: {},
  parameters: {
    layout: "padded",
    docs: {
      description: { component: "Значок меню дополнительных действий." },
    },
  },
} satisfies Meta<typeof MoreIcon>;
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
        <MoreIcon {...args} {...{}} />
      </div>
    </div>
  ),
};
