import { Component, input } from '@angular/core';

@Component({
  selector: 'lui-spinner',
  standalone: true,
  host: {
    role: 'status',
    '[attr.aria-label]': '"Loading"',
    '[attr.data-size]': 'size()',
  },
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .spinner {
      border-radius: 50%;
      border: 2px solid var(--lui-border);
      border-top-color: var(--lui-color-primary);
      animation: lui-spin 0.6s linear infinite;
    }

    :host([data-size='sm']) .spinner { width: 16px; height: 16px; }
    :host([data-size='md']) .spinner { width: 24px; height: 24px; }
    :host([data-size='lg']) .spinner { width: 32px; height: 32px; border-width: 3px; }

    @keyframes lui-spin {
      to { transform: rotate(360deg); }
    }
  `,
  template: `<div class="spinner"><span class="lui-sr-only">Loading...</span></div>`,
})
export class LuiSpinnerComponent {
  size = input<'sm' | 'md' | 'lg'>('md');
}
