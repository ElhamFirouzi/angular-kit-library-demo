import { type Meta, type StoryObj } from '@storybook/angular';
import { Button } from './button.component';

const meta: Meta<Button> = {
  title: 'My-Kit/Button',
  component: Button,
  argTypes: {
    label: {
      control: { type: 'text' },
    },
    variant: {
      options: ['primary', 'outline'],
      control: { type: 'select' },
    },
  },
};
export default meta;
type Story = StoryObj<Button>;

export const Primary: Story = {
  args: { label: 'ذخیره', variant: 'primary' },
  render: args => ({
    props: { ...args },
    template: `<my-button [label]="label" [variant]="variant" />`,
  }),
};

export const Outline: Story = {
  args: { label: 'انصراف', variant: 'outline' },
  render: args => ({
    props: { ...args },
    template: `<my-button [label]="label" [variant]="variant" />`,
  }),
};
