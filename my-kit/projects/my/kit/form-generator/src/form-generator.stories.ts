import type { Meta, StoryObj } from '@storybook/angular';
import { FormGeneratorComponent, type FormFieldConfig } from './form-generator.component';

const sampleFields: FormFieldConfig[] = [
  { name: 'fullName', label: 'نام و نام خانوادگی', required: true, minLength: 3 },
  { name: 'email', label: 'ایمیل', type: 'email', required: true },
  {
    name: 'role',
    label: 'نقش',
    type: 'select',
    placeholder: 'انتخاب نقش',
    options: [
      { label: 'مدیر', value: 'admin' },
      { label: 'کاربر', value: 'user' },
    ],
  },
  { name: 'notes', label: 'توضیحات', type: 'textarea', rows: 4 },
  { name: 'enabled', label: 'حساب فعال باشد', type: 'checkbox' },
];

const meta: Meta<FormGeneratorComponent> = {
  title: 'My-Kit/Form Generator',
  component: FormGeneratorComponent,
  args: {
    fields: sampleFields,
    columns: 2,
    gap: 16,
    submitLabel: 'ثبت اطلاعات',
    showSubmit: true,
  },
  argTypes: {
    columns: { control: { type: 'number' } },
    gap: { control: { type: 'number' } },
    submitLabel: { control: { type: 'text' } },
    showSubmit: { control: { type: 'boolean' } },
    formSubmit: { action: 'formSubmit' },
    formValueChange: { action: 'formValueChange' },
  },
};

export default meta;
type Story = StoryObj<FormGeneratorComponent>;

export const ConfigurableForm: Story = {};
