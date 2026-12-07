import { ChangeDetectionStrategy, Component, effect, input, output, signal } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
  type ValidatorFn,
} from '@angular/forms';
import type { Subscription } from 'rxjs';

export type FormFieldType =
  | 'text'
  | 'email'
  | 'number'
  | 'password'
  | 'tel'
  | 'date'
  | 'textarea'
  | 'select'
  | 'checkbox'
  | 'radio';

export interface FormFieldOption {
  label: string;
  value: string | number | boolean;
}

export interface FormFieldConfig {
  name: string;
  label: string;
  type?: FormFieldType;
  placeholder?: string;
  hint?: string;
  initialValue?: unknown;
  required?: boolean;
  disabled?: boolean;
  min?: number;
  max?: number;
  minLength?: number;
  maxLength?: number;
  pattern?: string | RegExp;
  rows?: number;
  cssClass?: string;
  options?: FormFieldOption[];
}

@Component({
  selector: 'my-form-generator',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './form-generator.component.html',
  styleUrl: './form-generator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormGeneratorComponent {
  /** Field definitions. Reconfiguring the fields preserves values for matching names. */
  fields = input<FormFieldConfig[]>([]);
  columns = input(1);
  gap = input(12);
  submitLabel = input('ارسال');
  showSubmit = input(true);

  /** Emitted with all field values when a valid form is submitted. */
  formSubmit = output<Record<string, unknown>>();
  /** Emitted whenever a field value changes. Includes disabled fields. */
  formValueChange = output<Record<string, unknown>>();

  readonly submitted = signal(false);
  form = new FormGroup<Record<string, FormControl<unknown>>>({});

  constructor() {
    effect(onCleanup => {
      this.configureForm(this.fields());
      const subscription: Subscription = this.form.valueChanges.subscribe(() => {
        this.formValueChange.emit(this.form.getRawValue());
      });
      onCleanup(() => subscription.unsubscribe());
    });
  }

  submit(): void {
    this.submitted.set(true);
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      return;
    }
    this.formSubmit.emit(this.form.getRawValue());
  }

  errorMessage(field: FormFieldConfig): string | null {
    const control = this.form.controls[field.name];
    if (!control || (!this.submitted() && !control.touched) || !control.errors) {
      return null;
    }
    if (control.hasError('required')) return `${field.label} الزامی است.`;
    if (control.hasError('email')) return 'فرمت ایمیل معتبر نیست.';
    if (control.hasError('minlength')) return `حداقل ${field.minLength} کاراکتر وارد کنید.`;
    if (control.hasError('maxlength')) return `حداکثر ${field.maxLength} کاراکتر مجاز است.`;
    if (control.hasError('min')) return `مقدار باید حداقل ${field.min} باشد.`;
    if (control.hasError('max')) return `مقدار باید حداکثر ${field.max} باشد.`;
    if (control.hasError('pattern')) return 'مقدار واردشده معتبر نیست.';
    return 'مقدار واردشده معتبر نیست.';
  }

  private configureForm(fields: FormFieldConfig[]): void {
    const previousValues = this.form.getRawValue();
    const controls: Record<string, FormControl<unknown>> = {};

    for (const field of fields) {
      const initialValue =
        field.initialValue !== undefined
          ? field.initialValue
          : previousValues[field.name] !== undefined
            ? previousValues[field.name]
            : field.type === 'checkbox'
              ? false
              : null;

      controls[field.name] = new FormControl<unknown>(
        { value: initialValue, disabled: !!field.disabled },
        this.validatorsFor(field),
      );
    }

    this.form = new FormGroup(controls);
    this.submitted.set(false);
  }

  private validatorsFor(field: FormFieldConfig): ValidatorFn[] {
    const validators: ValidatorFn[] = [];
    if (field.required) validators.push(Validators.required);
    if (field.type === 'email') validators.push(Validators.email);
    if (field.min !== undefined) validators.push(Validators.min(field.min));
    if (field.max !== undefined) validators.push(Validators.max(field.max));
    if (field.minLength !== undefined) validators.push(Validators.minLength(field.minLength));
    if (field.maxLength !== undefined) validators.push(Validators.maxLength(field.maxLength));
    if (field.pattern !== undefined) {
      const pattern =
        field.pattern instanceof RegExp
          ? new RegExp(field.pattern.source, field.pattern.flags.replace(/[gy]/g, ''))
          : field.pattern;
      validators.push(Validators.pattern(pattern));
    }
    return validators;
  }
}
