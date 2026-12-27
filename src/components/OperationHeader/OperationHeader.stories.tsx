import type { Meta, StoryObj } from "@storybook/react-vite";
import { OperationHeader } from "../index";

/** Действия с выбранной операцией. */
const meta = {
  title: "Components/Операции/OperationHeader",
  component: OperationHeader,
  tags: ["autodocs"],
  args: { title: "Операция" },
  argTypes: {
    title: { control: "text" },
    onBack: { action: "onBack" },
    onCopy: { action: "onCopy" },
    onRefund: { action: "onRefund" },
    onDelete: { action: "onDelete" },
  },
  parameters: {
    layout: "padded",
    docs: { description: { component: "Действия с выбранной операцией." } },
  },
} satisfies Meta<typeof OperationHeader>;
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
        <OperationHeader {...args} {...{}} />
      </div>
    </div>
  ),
};
