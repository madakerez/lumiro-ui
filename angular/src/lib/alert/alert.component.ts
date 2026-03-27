import { Component, input } from '@angular/core';

export type AlertVariant = 'info' | 'success' | 'warning' | 'error';

@Component({
  selector: 'lui-alert',
  standalone: true,
  host: {
    role: 'alert',
    '[attr.data-variant]': 'variant()',
  },
  styles: `
    :host {
      display: flex;
      gap: var(--lui-space-3);
      padding: var(--lui-space-4);
      border-radius: var(--lui-radius-md);
      border: 1px solid;
      font-size: var(--lui-text-sm);
      line-height: var(--lui-leading-relaxed);
    }

    :host([data-variant='info']) {
      background-color: var(--lui-color-info-bg);
      border-color: var(--lui-color-info);
      color: var(--lui-color-info-dark);
    }
    :host([data-variant='success']) {
      background-color: var(--lui-color-success-bg);
      border-color: var(--lui-color-success);
      color: var(--lui-color-success-dark);
    }
    :host([data-variant='warning']) {
      background-color: var(--lui-color-warning-bg);
      border-color: var(--lui-color-warning);
      color: var(--lui-color-warning-dark);
    }
    :host([data-variant='error']) {
      background-color: var(--lui-color-error-bg);
      border-color: var(--lui-color-error);
      color: var(--lui-color-error-dark);
    }

    .alert-content { flex: 1; }
  `,
  template: `
    <div class="alert-content">
      <ng-content />
    </div>
  `,
})
export class LuiAlertComponent {
  variant = input<AlertVariant>('info');
}

@Component({
  selector: 'lui-alert-title',
  standalone: true,
  styles: `:host { display: block; font-weight: var(--lui-weight-semibold); margin-bottom: var(--lui-space-1); }`,
  template: `<ng-content />`,
})
export class LuiAlertTitleComponent {}

@Component({
  selector: 'lui-alert-description',
  standalone: true,
  styles: `:host { display: block; opacity: 0.9; }`,
  template: `<ng-content />`,
})
export class LuiAlertDescriptionComponent {}
