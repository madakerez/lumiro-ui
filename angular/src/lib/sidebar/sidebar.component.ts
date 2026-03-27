import { Component, input } from '@angular/core';

@Component({
  selector: 'lui-sidebar',
  standalone: true,
  host: {
    '[attr.data-collapsed]': 'collapsed() || null',
  },
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      width: 240px;
      height: 100%;
      padding: var(--lui-space-4) 0;
      transition: width var(--lui-duration-slow) var(--lui-ease-default);
    }

    :host([data-collapsed]) {
      width: 64px;
    }
  `,
  template: `<ng-content />`,
})
export class LuiSidebarComponent {
  collapsed = input(false);
}

@Component({
  selector: 'lui-sidebar-section',
  standalone: true,
  styles: `
    :host {
      display: block;
      padding: var(--lui-space-2) var(--lui-space-3);
    }

    .section-label {
      font-size: var(--lui-text-xs);
      font-weight: var(--lui-weight-semibold);
      color: var(--lui-fg-muted);
      text-transform: uppercase;
      letter-spacing: var(--lui-tracking-wider);
      padding: var(--lui-space-1) var(--lui-space-3);
      margin-bottom: var(--lui-space-1);
    }
  `,
  template: `
    @if (label()) {
      <div class="section-label">{{ label() }}</div>
    }
    <ng-content />
  `,
})
export class LuiSidebarSectionComponent {
  label = input('');
}

@Component({
  selector: 'lui-sidebar-item',
  standalone: true,
  host: {
    '[attr.data-active]': 'active() || null',
  },
  styles: `
    :host {
      display: flex;
      align-items: center;
      gap: var(--lui-space-3);
      padding: var(--lui-space-2) var(--lui-space-3);
      margin: var(--lui-space-0-5) 0;
      border-radius: var(--lui-radius-md);
      font-family: var(--lui-font-sans);
      font-size: var(--lui-text-sm);
      font-weight: var(--lui-weight-medium);
      color: var(--lui-fg-secondary);
      cursor: pointer;
      transition:
        background-color var(--lui-duration-fast) var(--lui-ease-default),
        color var(--lui-duration-fast) var(--lui-ease-default);
      user-select: none;
    }

    :host(:hover) {
      background-color: var(--lui-bg-muted);
      color: var(--lui-fg);
    }

    :host([data-active]) {
      background-color: rgba(139, 90, 124, 0.08);
      color: var(--lui-color-primary);
    }

    .badge {
      margin-left: auto;
      font-size: var(--lui-text-xs);
      font-weight: var(--lui-weight-semibold);
      color: var(--lui-fg-muted);
      min-width: 20px;
      text-align: center;
    }

    :host([data-active]) .badge {
      color: var(--lui-color-primary);
    }
  `,
  template: `
    <ng-content select="[icon]" />
    <span><ng-content /></span>
    @if (badge()) {
      <span class="badge">{{ badge() }}</span>
    }
  `,
})
export class LuiSidebarItemComponent {
  active = input(false);
  badge = input('');
}
