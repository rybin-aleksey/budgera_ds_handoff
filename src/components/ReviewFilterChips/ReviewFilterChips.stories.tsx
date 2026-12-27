import type { Meta, StoryObj } from "@storybook/react-vite";
import { ReviewFilterChips } from "../index";

/** Выбор одного раздела или фильтра. */
const meta = {
  title: "Components/Выбор/ReviewFilterChips",
  component: ReviewFilterChips,
  tags: ["autodocs"],
  args: { selected: "Все" },
  argTypes: {
    selected: { control: "inline-radio", options: ["Все", "Не проверены"] },
    onChange: { action: "onChange" },
  },
  parameters: {
    layout: "padded",
    docs: { description: { component: "Выбор одного раздела или фильтра." } },
  },
} satisfies Meta<typeof ReviewFilterChips>;
export default meta;
type Story = StoryObj<typeof meta>;
/** Все */
export const All: Story = { name: "Все", args: { selected: "Все" } };
/** Не проверены */
export const Pending: Story = {
  name: "Не проверены",
  args: { selected: "Не проверены" },
};
/** Сравнение вариантов при одинаковых параметрах. */
export const AllVariants: Story = {
  name: "Все варианты",
  render: (args) => (
    <div className="matrix">
      <div>
        <small>Все</small>
        <ReviewFilterChips {...args} {...{ selected: "Все" }} />
      </div>
      <div>
        <small>Не проверены</small>
        <ReviewFilterChips {...args} {...{ selected: "Не проверены" }} />
      </div>
    </div>
  ),
};
