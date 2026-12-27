import type { Meta, StoryObj } from "@storybook/react-vite";
import { CategoryTile } from "../index";

/** Категория в рекомендациях и общем списке. */
const meta = {
  title: "Components/Выбор/CategoryTile",
  component: CategoryTile,
  tags: ["autodocs"],
  args: { group: "recommended", label: "Продукты", selected: false },
  argTypes: {
    group: { control: "inline-radio", options: ["recommended", "all"] },
    label: { control: "text" },
    selected: { control: "boolean" },
    onClick: { action: "onClick" },
  },
  parameters: {
    layout: "padded",
    docs: {
      description: { component: "Категория в рекомендациях и общем списке." },
    },
  },
} satisfies Meta<typeof CategoryTile>;
export default meta;
type Story = StoryObj<typeof meta>;
/** recommended · selected – */
export const Recommended: Story = {
  name: "recommended · selected –",
  args: { group: "recommended", selected: false },
};
/** recommended · selected ✓ */
export const RecommendedSelected: Story = {
  name: "recommended · selected ✓",
  args: { group: "recommended", selected: true },
};
/** all · selected – */
export const All: Story = {
  name: "all · selected –",
  args: { group: "all", selected: false },
};
/** all · selected ✓ */
export const AllSelected: Story = {
  name: "all · selected ✓",
  args: { group: "all", selected: true },
};
/** Сравнение вариантов при одинаковых параметрах. */
export const AllVariants: Story = {
  name: "Все варианты",
  render: (args) => (
    <div className="matrix">
      <div>
        <small>recommended · selected –</small>
        <CategoryTile
          {...args}
          {...{ group: "recommended", selected: false }}
        />
      </div>
      <div>
        <small>recommended · selected ✓</small>
        <CategoryTile {...args} {...{ group: "recommended", selected: true }} />
      </div>
      <div>
        <small>all · selected –</small>
        <CategoryTile {...args} {...{ group: "all", selected: false }} />
      </div>
      <div>
        <small>all · selected ✓</small>
        <CategoryTile {...args} {...{ group: "all", selected: true }} />
      </div>
    </div>
  ),
};
