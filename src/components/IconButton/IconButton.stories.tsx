import type { Meta, StoryObj } from "@storybook/react-vite";
import { IconButton } from "../index";

/** Действие с доступным именем и сменным значком. */
const meta = {
  title: "Components/Действия/IconButton",
  component: IconButton,
  tags: ["autodocs"],
  args: { size: "32x32", icon: "settings", label: "Настройки" },
  argTypes: {
    size: {
      control: "select",
      options: [
        "32x32",
        "28x28",
        "42x42",
        "42x42-selected",
        "42x42-accent",
        "56x42",
        "50x36",
        "36x36",
        "24x24",
        "48x36",
        "28x28-calendar",
      ],
    },
    icon: {
      control: "select",
      options: [
        "settings",
        "back",
        "plus",
        "close",
        "calendar",
        "operations",
        "plans",
        "filter",
        "delete",
      ],
    },
    label: { control: "text" },
    onClick: { action: "onClick" },
  },
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: "Действие с доступным именем и сменным значком.",
      },
    },
  },
} satisfies Meta<typeof IconButton>;
export default meta;
type Story = StoryObj<typeof meta>;
/** 32x32 */
export const Size0: Story = { name: "32x32", args: { size: "32x32" } };
/** 28x28 */
export const Size1: Story = { name: "28x28", args: { size: "28x28" } };
/** 42x42 */
export const Size2: Story = { name: "42x42", args: { size: "42x42" } };
/** 42x42-selected */
export const Size3: Story = {
  name: "42x42-selected",
  args: { size: "42x42-selected" },
};
/** 42x42-accent */
export const Size4: Story = {
  name: "42x42-accent",
  args: { size: "42x42-accent" },
};
/** 56x42 */
export const Size5: Story = { name: "56x42", args: { size: "56x42" } };
/** 50x36 */
export const Size6: Story = { name: "50x36", args: { size: "50x36" } };
/** 36x36 */
export const Size7: Story = { name: "36x36", args: { size: "36x36" } };
/** 24x24 */
export const Size8: Story = { name: "24x24", args: { size: "24x24" } };
/** 48x36 */
export const Size9: Story = { name: "48x36", args: { size: "48x36" } };
/** 28x28-calendar */
export const Size10: Story = {
  name: "28x28-calendar",
  args: { size: "28x28-calendar" },
};
/** settings · Настройки */
export const Size11: Story = {
  name: "settings · Настройки",
  args: { icon: "settings", label: "Настройки" },
};
/** back · Назад */
export const Size12: Story = {
  name: "back · Назад",
  args: { icon: "back", label: "Назад" },
};
/** plus · Добавить */
export const Size13: Story = {
  name: "plus · Добавить",
  args: { icon: "plus", label: "Добавить" },
};
/** close · Закрыть */
export const Size14: Story = {
  name: "close · Закрыть",
  args: { icon: "close", label: "Закрыть" },
};
/** calendar · Календарь */
export const Size15: Story = {
  name: "calendar · Календарь",
  args: { icon: "calendar", label: "Календарь" },
};
/** operations · Операции */
export const Size16: Story = {
  name: "operations · Операции",
  args: { icon: "operations", label: "Операции" },
};
/** plans · Планы */
export const Size17: Story = {
  name: "plans · Планы",
  args: { icon: "plans", label: "Планы" },
};
/** filter · Фильтр */
export const Size18: Story = {
  name: "filter · Фильтр",
  args: { icon: "filter", label: "Фильтр" },
};
/** delete · Удалить */
export const Size19: Story = {
  name: "delete · Удалить",
  args: { icon: "delete", label: "Удалить" },
};
/** Сравнение вариантов при одинаковых параметрах. */
export const AllVariants: Story = {
  name: "Все варианты",
  render: (args) => (
    <div className="matrix">
      <div>
        <small>32x32</small>
        <IconButton {...args} {...{ size: "32x32" }} />
      </div>
      <div>
        <small>28x28</small>
        <IconButton {...args} {...{ size: "28x28" }} />
      </div>
      <div>
        <small>42x42</small>
        <IconButton {...args} {...{ size: "42x42" }} />
      </div>
      <div>
        <small>42x42-selected</small>
        <IconButton {...args} {...{ size: "42x42-selected" }} />
      </div>
      <div>
        <small>42x42-accent</small>
        <IconButton {...args} {...{ size: "42x42-accent" }} />
      </div>
      <div>
        <small>56x42</small>
        <IconButton {...args} {...{ size: "56x42" }} />
      </div>
      <div>
        <small>50x36</small>
        <IconButton {...args} {...{ size: "50x36" }} />
      </div>
      <div>
        <small>36x36</small>
        <IconButton {...args} {...{ size: "36x36" }} />
      </div>
      <div>
        <small>24x24</small>
        <IconButton {...args} {...{ size: "24x24" }} />
      </div>
      <div>
        <small>48x36</small>
        <IconButton {...args} {...{ size: "48x36" }} />
      </div>
      <div>
        <small>28x28-calendar</small>
        <IconButton {...args} {...{ size: "28x28-calendar" }} />
      </div>
      <div>
        <small>settings · Настройки</small>
        <IconButton {...args} {...{ icon: "settings", label: "Настройки" }} />
      </div>
      <div>
        <small>back · Назад</small>
        <IconButton {...args} {...{ icon: "back", label: "Назад" }} />
      </div>
      <div>
        <small>plus · Добавить</small>
        <IconButton {...args} {...{ icon: "plus", label: "Добавить" }} />
      </div>
      <div>
        <small>close · Закрыть</small>
        <IconButton {...args} {...{ icon: "close", label: "Закрыть" }} />
      </div>
      <div>
        <small>calendar · Календарь</small>
        <IconButton {...args} {...{ icon: "calendar", label: "Календарь" }} />
      </div>
      <div>
        <small>operations · Операции</small>
        <IconButton {...args} {...{ icon: "operations", label: "Операции" }} />
      </div>
      <div>
        <small>plans · Планы</small>
        <IconButton {...args} {...{ icon: "plans", label: "Планы" }} />
      </div>
      <div>
        <small>filter · Фильтр</small>
        <IconButton {...args} {...{ icon: "filter", label: "Фильтр" }} />
      </div>
      <div>
        <small>delete · Удалить</small>
        <IconButton {...args} {...{ icon: "delete", label: "Удалить" }} />
      </div>
    </div>
  ),
};
