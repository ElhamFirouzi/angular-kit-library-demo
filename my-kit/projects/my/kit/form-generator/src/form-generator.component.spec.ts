import { TestBed } from '@angular/core/testing';
import { describe, expect, it, vi } from 'vitest';
import { FormGeneratorComponent, type FormFieldConfig } from './form-generator.component';

describe('FormGeneratorComponent', () => {
  it('renders configured fields and emits valid submitted values', async () => {
    await TestBed.configureTestingModule({ imports: [FormGeneratorComponent] }).compileComponents();
    const fixture = TestBed.createComponent(FormGeneratorComponent);
    const fields: FormFieldConfig[] = [
      { name: 'name', label: 'نام', required: true, minLength: 2 },
      {
        name: 'role',
        label: 'نقش',
        type: 'select',
        options: [{ label: 'مدیر', value: 'admin' }],
      },
      { name: 'active', label: 'فعال', type: 'checkbox' },
    ];
    fixture.componentRef.setInput('fields', fields);
    fixture.detectChanges();
    await fixture.whenStable();

    const submitted = vi.fn();
    fixture.componentInstance.formSubmit.subscribe(submitted);

    const nameInput = fixture.nativeElement.querySelector('#name') as HTMLInputElement;
    nameInput.value = 'آوا';
    nameInput.dispatchEvent(new Event('input', { bubbles: true }));
    fixture.detectChanges();

    const select = fixture.nativeElement.querySelector('#role') as HTMLSelectElement;
    select.value = select.options[1].value;
    select.dispatchEvent(new Event('change', { bubbles: true }));
    fixture.detectChanges();

    const checkbox = fixture.nativeElement.querySelector('#active') as HTMLInputElement;
    checkbox.click();
    fixture.detectChanges();

    (fixture.nativeElement.querySelector('form') as HTMLFormElement).dispatchEvent(
      new Event('submit', { bubbles: true, cancelable: true }),
    );
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('.my-form-field')).toHaveLength(3);
    expect(submitted).toHaveBeenCalledWith({ name: 'آوا', role: 'admin', active: true });
  });

  it('shows required errors and does not emit an invalid form', async () => {
    await TestBed.configureTestingModule({ imports: [FormGeneratorComponent] }).compileComponents();
    const fixture = TestBed.createComponent(FormGeneratorComponent);
    fixture.componentRef.setInput('fields', [{ name: 'email', label: 'ایمیل', type: 'email', required: true }]);
    fixture.detectChanges();
    await fixture.whenStable();

    const submitted = vi.fn();
    fixture.componentInstance.formSubmit.subscribe(submitted);
    (fixture.nativeElement.querySelector('form') as HTMLFormElement).dispatchEvent(
      new Event('submit', { bubbles: true, cancelable: true }),
    );
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.my-form-error')?.textContent).toContain('الزامی');
    expect(submitted).not.toHaveBeenCalled();
  });
});
