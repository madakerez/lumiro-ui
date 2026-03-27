import { Component } from '@angular/core';

@Component({
  selector: 'lui-page-header',
  standalone: true,
  styles: `
    :host {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--lui-space-4);
      margin-bottom: var(--lui-space-6);
    }

    .title-area {
      display: flex;
      flex-direction: column;
      gap: var(--lui-space-1);
      min-width: 0;
    }

    .actions {
      display: flex;
      align-items: center;
      gap: var(--lui-space-3);
      flex-shrink: 0;
    }
  `,
  template: `
    <div class="title-area">
      <ng-content select="[breadcrumb]" />
      <ng-content select="[title]" />
      <ng-content select="[description]" />
    </div>
    <div class="actions">
      <ng-content />
    </div>
  `,
})
export class LuiPageHeaderComponent {}

@Component({
  selector: 'lui-page-title',
  standalone: true,
  styles: `
    :host {
      display: block;
      font-family: var(--lui-font-serif);
      font-size: var(--lui-text-2xl);
      font-weight: var(--lui-weight-bold);
      color: var(--lui-fg);
      line-height: var(--lui-leading-snug);
      letter-spacing: var(--lui-tracking-tight);
    }
  `,
  template: `<ng-content />`,
})
export class LuiPageTitleComponent {}

@Component({
  selector: 'lui-page-description',
  standalone: true,
  styles: `
    :host {
      display: block;
      font-size: var(--lui-text-sm);
      color: var(--lui-fg-muted);
      line-height: var(--lui-leading-normal);
    }
  `,
  template: `<ng-content />`,
})
export class LuiPageDescriptionComponent {}
