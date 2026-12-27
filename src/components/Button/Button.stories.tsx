import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../index";

/** Кнопка с подписью высотой 44 px. */
const meta = {
  title: "Components/Действия/Button",
  component: Button,
  tags: ["autodocs"],
  args: { variant: "primary", label: "Сохранить", disabled: false },
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["primary", "copy", "refund"],
    },
    label: { control: "text" },
    disabled: { control: "boolean" },
    onClick: { action: "onClick" },
  },
  parameters: {
    layout: "padded",
    docs: { description: { component: "Кнопка с подписью высотой 44 px." } },
  },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;
/** primary · disabled – · Сохранить */
export const Primary: Story = {
  name: "primary · disabled – · Сохранить",
  args: { variant: "primary", disabled: false, label: "Сохранить" },
};
/** primary · disabled ✓ · Сохранить */
export const PrimaryDisabled: Story = {
  name: "primary · disabled ✓ · Сохранить",
  args: { variant: "primary", disabled: true, label: "Сохранить" },
};
/** copy · disabled – · Копировать */
export const Copy: Story = {
  name: "copy · disabled – · Копировать",
  args: { variant: "copy", disabled: false, label: "Копировать" },
};
/** copy · disabled ✓ · Копировать */
export const CopyDisabled: Story = {
  name: "copy · disabled ✓ · Копировать",
  args: { variant: "copy", disabled: true, label: "Копировать" },
};
/** refund · disabled – · Это возврат */
export const Refund: Story = {
  name: "refund · disabled – · Это возврат",
  args: { variant: "refund", disabled: false, label: "Это возврат" },
};
/** refund · disabled ✓ · Это возврат */
export const RefundDisabled: Story = {
  name: "refund · disabled ✓ · Это возврат",
  args: { variant: "refund", disabled: true, label: "Это возврат" },
};
/** Сравнение вариантов при одинаковых параметрах. */
export const AllVariants: Story = {
  name: "Все варианты",
  render: (args) => (
    <div className="matrix">
      <div>
        <small>primary · disabled – · Сохранить</small>
        <Button
          {...args}
          {...{ variant: "primary", disabled: false, label: "Сохранить" }}
        />
      </div>
      <div>
        <small>primary · disabled ✓ · Сохранить</small>
        <Button
          {...args}
          {...{ variant: "primary", disabled: true, label: "Сохранить" }}
        />
      </div>
      <div>
        <small>copy · disabled – · Копировать</small>
        <Button
          {...args}
          {...{ variant: "copy", disabled: false, label: "Копировать" }}
        />
      </div>
      <div>
        <small>copy · disabled ✓ · Копировать</small>
        <Button
          {...args}
          {...{ variant: "copy", disabled: true, label: "Копировать" }}
        />
      </div>
      <div>
        <small>refund · disabled – · Это возврат</small>
        <Button
          {...args}
          {...{ variant: "refund", disabled: false, label: "Это возврат" }}
        />
      </div>
      <div>
        <small>refund · disabled ✓ · Это возврат</small>
        <Button
          {...args}
          {...{ variant: "refund", disabled: true, label: "Это возврат" }}
        />
      </div>
    </div>
  ),
};
