import type { Meta, StoryObj } from "@storybook/react-vite";
import { Dialog } from "../index";

/** Окно с сообщением и основным действием. */
const meta = {
  title: "Components/Диалоги/Dialog",
  component: Dialog,
  tags: ["autodocs"],
  args: {
    title: "Сбой сохранения",
    heading: "Сервер не ответил",
    description:
      "Проверьте статус плана перед повторной отправкой. Настройки остались в форме.",
    action: "Проверить статус",
  },
  argTypes: {
    title: { control: "text" },
    heading: { control: "text" },
    description: { control: "text" },
    action: { control: "text" },
    onClose: { action: "onClose" },
    onConfirm: { action: "onConfirm" },
  },
  parameters: {
    layout: "padded",
    docs: {
      description: { component: "Окно с сообщением и основным действием." },
    },
  },
} satisfies Meta<typeof Dialog>;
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
        <Dialog {...args} {...{}} />
      </div>
    </div>
  ),
};
