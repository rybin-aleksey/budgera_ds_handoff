import type { Meta, StoryObj } from "@storybook/react-vite";
import { PlanCategoryRow } from "../index";

/** Категория, план, факт и остаток. */
const meta = {
  title: "Components/Планы/PlanCategoryRow",
  component: PlanCategoryRow,
  tags: ["autodocs"],
  args: {
    layout: "default",
    label: "Кафе и рестораны",
    limit: 8000,
    spent: 8500,
  },
  argTypes: {
    layout: { control: "inline-radio", options: ["default", "empty"] },
    label: { control: "text" },
    limit: { control: "number" },
    spent: { control: "number" },
    onClick: { action: "onClick" },
  },
  parameters: {
    layout: "padded",
    docs: { description: { component: "Категория, план, факт и остаток." } },
  },
} satisfies Meta<typeof PlanCategoryRow>;
export default meta;
type Story = StoryObj<typeof meta>;
/** default */
export const Default: Story = { name: "default", args: { layout: "default" } };
/** empty */
export const Empty: Story = { name: "empty", args: { layout: "empty" } };
/** Сравнение вариантов при одинаковых параметрах. */
export const AllVariants: Story = {
  name: "Все варианты",
  render: (args) => (
    <div className="matrix">
      <div>
        <small>default</small>
        <PlanCategoryRow {...args} {...{ layout: "default" }} />
      </div>
      <div>
        <small>empty</small>
        <PlanCategoryRow {...args} {...{ layout: "empty" }} />
      </div>
    </div>
  ),
};
