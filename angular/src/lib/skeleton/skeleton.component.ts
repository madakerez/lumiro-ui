import { Component, input } from '@angular/core';

@Component({
  selector: 'lui-skeleton',
  standalone: true,
  host: {
    'aria-hidden': 'true',
    '[attr.data-variant]': 'variant()',
    '[style.width]': 'width()',
    '[style.height]': 'height()',
  },
  styles: `
    :host {
      display: block;
      background: var(--lui-color-neutral-200);
      border-radius: var(--lui-radius-md);
      overflow: hidden;
      position: relative;
    }

    :host::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(
        90deg,
        transparent 0%,
        rgba(255, 255, 255, 0.4) 50%,
        transparent 100%
      );
      animation: lui-shimmer 1.5s ease-in-out infinite;
    }

    :host([data-variant='text']) {
      height: 14px;
      border-radius: var(--lui-radius-sm);
    }

    :host([data-variant='circular']) {
      border-radius: var(--lui-radius-full);
    }

    :host([data-variant='rectangular']) {
      border-radius: var(--lui-radius-md);
    }

    @keyframes lui-shimmer {
      0% { transform: translateX(-100%); }
      100% { transform: translateX(100%); }
    }
  `,
  template: '',
})
export class LuiSkeletonComponent {
  variant = input<'text' | 'circular' | 'rectangular'>('rectangular');
  width = input<string>('100%');
  height = input<string>('');
}
