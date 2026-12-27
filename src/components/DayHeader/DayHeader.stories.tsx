import type { Meta, StoryObj } from "@storybook/react-vite";
import { DayHeader } from "../index";

/** Итог операций за день. */
const meta = {
  title: "Components/Операции/DayHeader",
  component: DayHeader,
  tags: ["autodocs"],
  args: { type: "positive", date: "пн, 21 сентября, Вчера", amount: 81222 },
  argTypes: {
    type: { control: "inline-radio", options: ["positive", "negative"] },
    date: { control: "text" },
    amount: { control: "number" },
  },
  parameters: {
    layout: "padded",
    docs: { description: { component: "Итог операций за день." } },
  },
} satisfies Meta<typeof DayHeader>;
export default meta;
type Story = StoryObj<typeof meta>;
/** positive */
export const Positive: Story = { name: "positive", args: { type: "positive" } };
/** negative */
export const Negative: Story = { name: "negative", args: { type: "negative" } };
/** Сравнение вариантов при одинаковых параметрах. */
export const AllVariants: Story = {
  name: "Все варианты",
  render: (args) => (
    <div className="matrix">
      <div>
        <small>positive</small>
        <DayHeader {...args} {...{ type: "positive" }} />
      </div>
      <div>
        <small>negative</small>
        <DayHeader {...args} {...{ type: "negative" }} />
      </div>
    </div>
  ),
};
