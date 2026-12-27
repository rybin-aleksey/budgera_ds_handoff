import type { Meta, StoryObj } from "@storybook/react-vite";
import { Notice } from "../index";

/** Пустое состояние или повтор действия после ошибки. */
const meta = {
  title: "Components/Диалоги/Notice",
  component: Notice,
  tags: ["autodocs"],
  args: {
    title: "Сервер не ответил",
    description:
      "Проверьте статус плана перед повторной отправкой. Настройки остались в форме.",
    action: "Проверить статус",
  },
  argTypes: {
    title: { control: "text" },
    description: { control: "text" },
    action: { control: "text" },
    onClick: { action: "onClick" },
  },
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: "Пустое состояние или повтор действия после ошибки.",
      },
    },
  },
} satisfies Meta<typeof Notice>;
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
        <Notice {...args} {...{}} />
      </div>
    </div>
  ),
};
