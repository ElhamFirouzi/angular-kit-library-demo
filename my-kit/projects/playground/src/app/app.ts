import { Component } from '@angular/core';
import { Button, Chip } from '@my/kit';

@Component({
  imports: [Button, Chip],
  selector: 'app-root',
  template: `
    <div style="display:flex; gap:12px; padding:40px; justify-content:center;">
      <my-button label="ذخیره" variant="primary" />
      <my-button label="انصراف" variant="outline" />
    </div>
    <div style="display:flex; gap:8px; padding:0 40px; justify-content:center; flex-wrap:wrap;">
      <my-chip type="success">موفق</my-chip>
      <my-chip type="info">اطلاعات</my-chip>
      <my-chip type="warning">هشدار</my-chip>
      <my-chip type="error">خطا</my-chip>
      <my-chip type="gray" [removable]="true">خنثی</my-chip>
    </div>
  `,
  styles: [],
})
export class App {}

