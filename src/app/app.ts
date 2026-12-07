import { JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { Button, Chip, FormGeneratorComponent, type FormFieldConfig } from '@my/kit';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Button, Chip, FormGeneratorComponent, JsonPipe],
  template: `
    <main>
      <h1>kit-demo</h1>
      <section aria-label="Buttons">
        <my-button label="ذخیره" variant="primary" />
        <my-button label="انصراف" variant="outline" />
      </section>
      <section aria-label="Chips">
        <my-chip type="success">موفق</my-chip>
        <my-chip type="info">اطلاعات</my-chip>
        <my-chip type="warning">هشدار</my-chip>
        <my-chip type="error">خطا</my-chip>
        <my-chip type="gray" [removable]="true">خنثی</my-chip>
      </section>
      <section class="form-section" aria-label="Generated form">
        <h2>فرم‌ساز قابل پیکربندی</h2>
        <my-form-generator
          [fields]="formFields"
          [columns]="2"
          [gap]="16"
          submitLabel="ثبت اطلاعات"
          (formSubmit)="onFormSubmit($event)"
        />
        @if (submittedData) {
          <h3>اطلاعات ارسالی</h3>
          <pre>{{ submittedData | json }}</pre>
        }
      </section>
    </main>
  `,
  styles: [`
    main { max-width: 900px; margin: 3rem auto; padding: 0 1.5rem; font-family: system-ui, sans-serif; }
    h1 { margin-bottom: 2rem; }
    section { display: flex; align-items: center; flex-wrap: wrap; gap: 12px; margin: 1.5rem 0; }
    .form-section { display: block; margin-top: 3rem; padding: 1.5rem; border: 1px solid #e5e7eb; border-radius: 12px; }
    h2 { margin-top: 0; }
    pre { overflow: auto; padding: 1rem; background: #f3f4f6; border-radius: 8px; }
  `],
})
export class App {
  readonly formFields: FormFieldConfig[] = [
    { name: 'fullName', label: 'نام و نام خانوادگی', required: true, minLength: 3, placeholder: 'نام خود را وارد کنید' },
    { name: 'email', label: 'ایمیل', type: 'email', required: true, placeholder: 'name@example.com' },
    {
      name: 'role', label: 'نقش', type: 'select', required: true, placeholder: 'انتخاب نقش',
      options: [{ label: 'مدیر', value: 'admin' }, { label: 'کاربر', value: 'user' }],
    },
    { name: 'notes', label: 'توضیحات', type: 'textarea', rows: 3, placeholder: 'توضیحات اختیاری' },
    { name: 'active', label: 'حساب فعال باشد', type: 'checkbox', initialValue: true },
  ];

  submittedData: Record<string, unknown> | null = null;

  onFormSubmit(value: Record<string, unknown>): void {
    this.submittedData = value;
  }
}
