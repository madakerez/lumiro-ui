import { Component } from '@angular/core';

@Component({
  selector: 'lui-header',
  standalone: true,
  styles: `
    :host {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 56px;
      padding: 0 var(--lui-space-6);
      gap: var(--lui-space-4);
    }

    .header-left {
      display: flex;
      align-items: center;
      gap: var(--lui-space-3);
      flex: 1;
      min-width: 0;
    }

    .header-right {
      display: flex;
      align-items: center;
      gap: var(--lui-space-2);
      flex-shrink: 0;
    }
  `,
  template: `
    <div class="header-left">
      <ng-content select="[search]" />
    </div>
    <div class="header-right">
      <ng-content />
    </div>
  `,
})
export class LuiHeaderComponent {}
