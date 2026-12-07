import { Component, input } from '@angular/core';

export type ButtonVariant = 'primary' | 'outline';

@Component({
  selector: 'my-button',
  standalone: true,
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss',
})
export class Button {
  label = input<string>('Click me');
  variant = input<ButtonVariant>('primary');
}
