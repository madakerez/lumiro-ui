import { Component, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'lui-app-shell',
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  styles: `
    lui-app-shell {
      display: grid;
      grid-template-columns: auto 1fr;
      grid-template-rows: auto 1fr;
      min-height: 100vh;
      background-color: var(--lui-bg);
    }

    lui-app-shell[data-sidebar-collapsed] {
      grid-template-columns: auto 1fr;
    }

    .lui-shell-sidebar {
      grid-row: 1 / -1;
      grid-column: 1;
      border-right: 1px solid var(--lui-border);
      background-color: var(--lui-bg-card);
      overflow-y: auto;
      overflow-x: hidden;
    }

    .lui-shell-header {
      grid-row: 1;
      grid-column: 2;
      border-bottom: 1px solid var(--lui-border);
      background-color: var(--lui-bg-card);
    }

    .lui-shell-main {
      grid-row: 2;
      grid-column: 2;
      overflow-y: auto;
      padding: var(--lui-space-6);
    }
  `,
  template: `
    <div class="lui-shell-sidebar">
      <ng-content select="[sidebar]" />
    </div>
    <div class="lui-shell-header">
      <ng-content select="[header]" />
    </div>
    <div class="lui-shell-main">
      <ng-content />
    </div>
  `,
})
export class LuiAppShellComponent {}
