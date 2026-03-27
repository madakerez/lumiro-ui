import { Component, input } from '@angular/core';

@Component({
  selector: 'lui-breadcrumb',
  standalone: true,
  host: { 'aria-label': 'Breadcrumb' },
  styles: `
    :host {
      display: block;
    }
    nav {
      display: flex;
      align-items: center;
      gap: var(--lui-space-1);
      font-size: var(--lui-text-sm);
      color: var(--lui-fg-muted);
    }
  `,
  template: `<nav><ng-content /></nav>`,
})
export class LuiBreadcrumbComponent {}

@Component({
  selector: 'lui-breadcrumb-item',
  standalone: true,
  host: {
    '[attr.aria-current]': 'active() ? "page" : null',
  },
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      gap: var(--lui-space-1);
    }
    :host([aria-current='page']) {
      color: var(--lui-fg);
      font-weight: var(--lui-weight-medium);
    }
    a {
      color: var(--lui-fg-muted);
      text-decoration: none;
      transition: color var(--lui-duration-fast) var(--lui-ease-default);
    }
    a:hover { color: var(--lui-fg); }
  `,
  template: `<ng-content />`,
})
export class LuiBreadcrumbItemComponent {
  active = input(false);
}

@Component({
  selector: 'lui-breadcrumb-separator',
  standalone: true,
  host: { 'aria-hidden': 'true' },
  styles: `:host { display: inline-flex; color: var(--lui-color-neutral-400); padding: 0 var(--lui-space-1); font-size: var(--lui-text-xs); }`,
  template: `<ng-content><span>/</span></ng-content>`,
})
export class LuiBreadcrumbSeparatorComponent {}
