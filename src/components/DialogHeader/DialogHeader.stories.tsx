import type { Meta, StoryObj } from "@storybook/react-vite";
import { DialogHeader } from "../index";

/** Заголовок окна с закрытием. */
const meta = {
  title: "Components/Диалоги/DialogHeader",
  component: DialogHeader,
  tags: ["autodocs"],
  args: { title: "Лимит категории" },
  argTypes: { title: { control: "text" }, onClose: { action: "onClose" } },
  parameters: {
    layout: "padded",
    docs: { description: { component: "Заголовок окна с закрытием." } },
  },
} satisfies Meta<typeof DialogHeader>;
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
        <DialogHeader {...args} {...{}} />
      </div>
    </div>
  ),
};
