import { Component, input, computed } from '@angular/core';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

@Component({
  selector: 'lui-avatar',
  standalone: true,
  host: {
    '[attr.data-size]': 'size()',
  },
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border-radius: var(--lui-radius-full);
      overflow: hidden;
      flex-shrink: 0;
      background: linear-gradient(135deg, var(--lui-color-primary), var(--lui-color-primary-light));
      color: #fff;
      font-family: var(--lui-font-sans);
      font-weight: var(--lui-weight-semibold);
      user-select: none;
    }

    :host([data-size='xs']) { width: 24px; height: 24px; font-size: 10px; }
    :host([data-size='sm']) { width: 32px; height: 32px; font-size: 12px; }
    :host([data-size='md']) { width: 40px; height: 40px; font-size: 14px; }
    :host([data-size='lg']) { width: 48px; height: 48px; font-size: 16px; }
    :host([data-size='xl']) { width: 64px; height: 64px; font-size: 20px; }

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  `,
  template: `
    @if (src() && !imgError) {
      <img [src]="src()" [alt]="alt()" (error)="onImgError()" />
    } @else {
      {{ initials() }}
    }
  `,
})
export class LuiAvatarComponent {
  src = input<string>('');
  alt = input('');
  fallback = input('');
  size = input<AvatarSize>('md');

  imgError = false;

  initials = computed(() => {
    const name = this.fallback() || this.alt() || '';
    return name
      .split(' ')
      .filter(Boolean)
      .map(w => w[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
  });

  onImgError() {
    this.imgError = true;
  }
}
