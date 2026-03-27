import { Component, input, computed } from '@angular/core';

@Component({
  selector: 'lui-progress',
  standalone: true,
  host: {
    role: 'progressbar',
    '[attr.aria-valuenow]': 'value()',
    '[attr.aria-valuemin]': '0',
    '[attr.aria-valuemax]': 'max()',
    '[attr.data-indeterminate]': 'indeterminate() || null',
  },
  styles: `
    :host {
      display: block;
      width: 100%;
      height: 6px;
      background-color: var(--lui-color-neutral-200);
      border-radius: var(--lui-radius-full);
      overflow: hidden;
    }

    .bar {
      height: 100%;
      background-color: var(--lui-color-primary);
      border-radius: var(--lui-radius-full);
      transition: width var(--lui-duration-slow) var(--lui-ease-default);
    }

    :host([data-indeterminate]) .bar {
      width: 40% !important;
      animation: lui-progress-indeterminate 1.5s ease-in-out infinite;
    }

    @keyframes lui-progress-indeterminate {
      0% { transform: translateX(-100%); }
      100% { transform: translateX(350%); }
    }
  `,
  template: `<div class="bar" [style.width.%]="percentage()"></div>`,
})
export class LuiProgressComponent {
  value = input(0);
  max = input(100);
  indeterminate = input(false);

  percentage = computed(() => {
    if (this.indeterminate()) return 0;
    return Math.min(100, Math.max(0, (this.value() / this.max()) * 100));
  });
}
