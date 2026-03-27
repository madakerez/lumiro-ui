import { Component, input } from '@angular/core';

@Component({
  selector: 'lui-empty-state',
  standalone: true,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: var(--lui-space-12) var(--lui-space-6);
      gap: var(--lui-space-4);
    }

    .icon-wrapper {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 64px;
      height: 64px;
      border-radius: var(--lui-radius-full);
      background-color: var(--lui-bg-muted);
      color: var(--lui-fg-muted);
    }

    .title {
      font-family: var(--lui-font-sans);
      font-size: var(--lui-text-lg);
      font-weight: var(--lui-weight-semibold);
      color: var(--lui-fg);
    }

    .description {
      font-size: var(--lui-text-sm);
      color: var(--lui-fg-muted);
      max-width: 360px;
      line-height: var(--lui-leading-relaxed);
    }

    .action {
      margin-top: var(--lui-space-2);
    }
  `,
  template: `
    <div class="icon-wrapper">
      <ng-content select="[icon]" />
    </div>
    @if (title()) {
      <div class="title">{{ title() }}</div>
    }
    @if (description()) {
      <div class="description">{{ description() }}</div>
    }
    <div class="action">
      <ng-content />
    </div>
  `,
})
export class LuiEmptyStateComponent {
  title = input('');
  description = input('');
}
