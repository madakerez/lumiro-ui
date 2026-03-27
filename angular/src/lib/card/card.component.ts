import { Component } from '@angular/core';

@Component({
  selector: 'lui-card',
  standalone: true,
  styles: `
    :host {
      display: block;
      border-radius: var(--lui-radius-lg);
      border: 1px solid var(--lui-border);
      background-color: var(--lui-bg-card);
      color: var(--lui-fg);
      box-shadow: var(--lui-shadow-sm);
    }
  `,
  template: `<ng-content />`,
})
export class LuiCardComponent {}

@Component({
  selector: 'lui-card-header',
  standalone: true,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: var(--lui-space-1);
      padding: var(--lui-space-6);
    }
  `,
  template: `<ng-content />`,
})
export class LuiCardHeaderComponent {}

@Component({
  selector: 'lui-card-title',
  standalone: true,
  styles: `
    :host {
      display: block;
      font-family: var(--lui-font-sans);
      font-size: var(--lui-text-lg);
      font-weight: var(--lui-weight-semibold);
      line-height: var(--lui-leading-snug);
      letter-spacing: var(--lui-tracking-tight);
      color: var(--lui-fg);
    }
  `,
  template: `<ng-content />`,
})
export class LuiCardTitleComponent {}

@Component({
  selector: 'lui-card-description',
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
export class LuiCardDescriptionComponent {}

@Component({
  selector: 'lui-card-content',
  standalone: true,
  styles: `
    :host {
      display: block;
      padding: 0 var(--lui-space-6) var(--lui-space-6);
    }
  `,
  template: `<ng-content />`,
})
export class LuiCardContentComponent {}

@Component({
  selector: 'lui-card-footer',
  standalone: true,
  styles: `
    :host {
      display: flex;
      align-items: center;
      gap: var(--lui-space-3);
      padding: 0 var(--lui-space-6) var(--lui-space-6);
    }
  `,
  template: `<ng-content />`,
})
export class LuiCardFooterComponent {}
