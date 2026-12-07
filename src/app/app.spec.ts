import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  it('should render kit button and chip components', async () => {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('my-button')).toBeTruthy();
    expect(element.querySelectorAll('my-chip').length).toBe(5);
    expect(element.querySelector('my-form-generator')).toBeTruthy();
    expect(element.textContent).toContain('ذخیره');
  });
});

