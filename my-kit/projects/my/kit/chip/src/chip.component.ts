import { ChangeDetectionStrategy, Component, HostBinding, input } from '@angular/core';

export type ChipType = 'success' | 'info' | 'warning' | 'error' | 'gray' | 'transparent';

@Component({
  selector: 'my-chip',
  standalone: true,
  templateUrl: './chip.component.html',
  styleUrl: './chip.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Chip {
  type = input<ChipType>('transparent');
  removable = input<boolean>(false);

  @HostBinding('class')
  get classBinding(): string {
    return `my-chip ${this.type()}`;
  }
}
