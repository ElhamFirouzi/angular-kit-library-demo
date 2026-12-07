# MyKit

## Form generator

The standalone `FormGeneratorComponent` builds an Angular reactive form from a `FormFieldConfig[]` array. Import it from `@my/kit`, add it to the consuming component's `imports`, then bind the field configuration and submit handler:

```ts
import { FormGeneratorComponent, type FormFieldConfig } from '@my/kit';

fields: FormFieldConfig[] = [
  { name: 'name', label: 'Name', required: true, minLength: 2 },
  { name: 'email', label: 'Email', type: 'email', required: true },
  {
    name: 'role', label: 'Role', type: 'select',
    options: [{ label: 'Admin', value: 'admin' }, { label: 'User', value: 'user' }],
  },
  { name: 'notes', label: 'Notes', type: 'textarea' },
  { name: 'active', label: 'Active', type: 'checkbox', initialValue: true },
];

onSubmit(value: Record<string, unknown>): void {
  console.log(value);
}
```

```html
<my-form-generator
  [fields]="fields"
  [columns]="2"
  [gap]="16"
  submitLabel="Save"
  (formSubmit)="onSubmit($event)"
/>
```

Supported field types: `text`, `email`, `number`, `password`, `tel`, `date`, `textarea`, `select`, `checkbox`, and `radio`. Field config supports `required`, `disabled`, `initialValue`, `min`, `max`, `minLength`, `maxLength`, `pattern`, `placeholder`, `hint`, `rows`, `cssClass`, and select/radio `options`. `formSubmit` emits only for a valid form; `formValueChange` emits current values as users edit fields.

---


# Kit

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.3.0.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the library, run:

```bash
ng build kit
```

This command will compile your project, and the build artifacts will be placed in the `dist/` directory.

### Publishing the Library

Once the project is built, you can publish your library by following these steps:

1. Navigate to the `dist` directory:

   ```bash
   cd dist/kit
   ```

2. Run the `npm publish` command to publish your library to the npm registry:
   ```bash
   npm publish
   ```

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
