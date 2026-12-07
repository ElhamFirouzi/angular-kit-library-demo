import { type Meta, type StoryObj } from '@storybook/angular';
import { Chip } from './chip.component';

const meta: Meta<Chip> = {
  title: 'My-Kit/Chip',
  component: Chip,
  argTypes: {
    type: {
      options: ['success', 'info', 'warning', 'error', 'gray', 'transparent'],
      control: { type: 'select' },
    },
    removable: {
      control: { type: 'boolean' },
    },
  },
};
export default meta;
type Story = StoryObj<Chip>;

export const ChipStory: Story = {
  args: {
    type: 'success',
    removable: false,
  },
  render: args => ({
    props: { ...args },
    template: `<my-chip [type]="type" [removable]="removable">فعال</my-chip>`,
  }),
};

export const AllTypes: Story = {
  args: { type: 'success' },
  render: () => ({
    template: `
      <div class="flex gap-2 flex-wrap items-center">
        <my-chip type="success">موفق</my-chip>
        <my-chip type="info">اطلاعات</my-chip>
        <my-chip type="warning">هشدار</my-chip>
        <my-chip type="error">خطا</my-chip>
        <my-chip type="gray">خنثی</my-chip>
        <my-chip type="transparent">شفاف</my-chip>
      </div>
    `,
    styles: [
      `div { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }`,
    ],
  }),
};

export const Removable: Story = {
  args: { type: 'info', removable: true },
  render: args => ({
    props: { ...args },
    template: `<my-chip [type]="type" [removable]="removable">تگ حذف‌شدنی</my-chip>`,
  }),
};
