import { Component, input, computed } from '@angular/core';
import { LucideAngularModule, TrendingUp, TrendingDown, Minus } from 'lucide-angular';

@Component({
  selector: 'lui-stat-card',
  standalone: true,
  imports: [LucideAngularModule],
  styles: `
    :host {
      display: block;
      padding: var(--lui-space-5);
      border: 1px solid var(--lui-border);
      border-radius: var(--lui-radius-lg);
      background-color: var(--lui-bg-card);
    }

    .label {
      font-size: var(--lui-text-xs);
      font-weight: var(--lui-weight-medium);
      color: var(--lui-fg-muted);
      text-transform: uppercase;
      letter-spacing: var(--lui-tracking-wider);
      margin-bottom: var(--lui-space-2);
    }

    .value {
      font-family: var(--lui-font-sans);
      font-size: var(--lui-text-3xl);
      font-weight: var(--lui-weight-bold);
      color: var(--lui-fg);
      line-height: var(--lui-leading-none);
    }

    .value .unit {
      font-size: var(--lui-text-sm);
      font-weight: var(--lui-weight-normal);
      color: var(--lui-fg-muted);
      margin-left: var(--lui-space-1);
    }

    .trend {
      display: inline-flex;
      align-items: center;
      gap: var(--lui-space-1);
      margin-top: var(--lui-space-2);
      font-size: var(--lui-text-xs);
      font-weight: var(--lui-weight-medium);
    }

    .trend.up { color: var(--lui-color-success-dark); }
    .trend.down { color: var(--lui-color-error-dark); }
    .trend.flat { color: var(--lui-fg-muted); }
  `,
  template: `
    <div class="label">{{ label() }}</div>
    <div class="value">
      {{ value() }}
      @if (unit()) { <span class="unit">{{ unit() }}</span> }
    </div>
    @if (trendValue() !== undefined) {
      <div class="trend" [class]="trendDirection()">
        <lucide-icon [img]="trendIcon()" [size]="14" />
        {{ trendText() }}
      </div>
    }
  `,
})
export class LuiStatCardComponent {
  label = input('');
  value = input<string | number>('');
  unit = input('');
  trendValue = input<number | undefined>(undefined);
  trendLabel = input('');

  trendDirection = computed(() => {
    const v = this.trendValue();
    if (v === undefined || v === 0) return 'flat';
    return v > 0 ? 'up' : 'down';
  });

  trendIcon = computed(() => {
    const dir = this.trendDirection();
    if (dir === 'up') return TrendingUp;
    if (dir === 'down') return TrendingDown;
    return Minus;
  });

  trendText = computed(() => {
    const v = this.trendValue();
    if (v === undefined) return '';
    const prefix = v > 0 ? '+' : '';
    const label = this.trendLabel();
    return `${prefix}${v}${label ? ' ' + label : ''}`;
  });
}
