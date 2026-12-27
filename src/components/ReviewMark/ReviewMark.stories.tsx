import type { Meta, StoryObj } from "@storybook/react-vite";
import { ReviewMark } from "../index";

/** Отметка проверки операции. */
const meta = {
  title: "Components/Выбор/ReviewMark",
  component: ReviewMark,
  tags: ["autodocs"],
  args: { isMarked: false },
  argTypes: {
    isMarked: { control: "boolean" },
    onChange: { action: "onChange" },
  },
  parameters: {
    layout: "padded",
    docs: { description: { component: "Отметка проверки операции." } },
  },
} satisfies Meta<typeof ReviewMark>;
export default meta;
type Story = StoryObj<typeof meta>;
/** isMarked – */
export const Default: Story = { name: "isMarked –", args: { isMarked: false } };
/** isMarked ✓ */
export const Enabled: Story = { name: "isMarked ✓", args: { isMarked: true } };
/** Сравнение вариантов при одинаковых параметрах. */
export const AllVariants: Story = {
  name: "Все варианты",
  render: (args) => (
    <div className="matrix">
      <div>
        <small>isMarked –</small>
        <ReviewMark {...args} {...{ isMarked: false }} />
      </div>
      <div>
        <small>isMarked ✓</small>
        <ReviewMark {...args} {...{ isMarked: true }} />
      </div>
    </div>
  ),
};
