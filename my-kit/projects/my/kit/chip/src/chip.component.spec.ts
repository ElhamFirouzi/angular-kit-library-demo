import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { Chip } from './chip.component';

@Component({
  selector: 'test-host',
  standalone: true,
  imports: [Chip],
  template: `<my-chip type="success" [removable]="true">موفق</my-chip>`,
})
class TestHost {}

describe('Chip', () => {
  it('should render chip with content and type class', () => {
    const fixture = TestBed.configureTestingModule({
      imports: [TestHost],
    }).createComponent(TestHost);
    fixture.detectChanges();

    const el = fixture.nativeElement.querySelector('my-chip') as HTMLElement;
    expect(el).toBeTruthy();
    expect(el.classList.contains('success')).toBe(true);
    expect(el.textContent).toContain('موفق');
    expect(el.querySelector('.my-chip__remove')).toBeTruthy();
  });
});
