import { Component, input, signal, forwardRef, computed } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { LucideAngularModule, Star } from 'lucide-angular';

@Component({
  selector: 'lui-rating',
  standalone: true,
  imports: [LucideAngularModule],
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => LuiRatingComponent), multi: true },
  ],
  host: {
    role: 'radiogroup',
    '[attr.aria-label]': '"Rating"',
    '[attr.data-readonly]': 'readonly() || null',
  },
  styles: `
    :host {
      display: inline-flex;
      gap: var(--lui-space-0-5);
    }

    .star {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: var(--lui-space-0-5);
      border: none;
      background: transparent;
      cursor: pointer;
      color: var(--lui-color-neutral-300);
      transition: color var(--lui-duration-fast) var(--lui-ease-default);
      border-radius: var(--lui-radius-sm);

      &:focus-visible {
        outline: none;
        box-shadow: 0 0 0 2px var(--lui-ring-offset), 0 0 0 4px var(--lui-ring);
      }
    }

    .star.filled {
      color: var(--lui-color-accent);
    }

    .star.hovered {
      color: var(--lui-color-accent-light);
    }

    :host([data-readonly]) .star {
      cursor: default;
      pointer-events: none;
    }
  `,
  template: `
    @for (i of stars(); track i) {
      <button
        class="star"
        [class.filled]="i <= value()"
        [class.hovered]="!readonly() && hoveredStar() > 0 && i <= hoveredStar()"
        [attr.aria-label]="i + ' star' + (i > 1 ? 's' : '')"
        [attr.aria-checked]="i === value()"
        (click)="select(i)"
        (mouseenter)="hoveredStar.set(i)"
        (mouseleave)="hoveredStar.set(0)"
        [attr.tabindex]="i === value() || (value() === 0 && i === 1) ? 0 : -1"
        (keydown.arrowRight)="select(Math.min(value() + 1, max()))"
        (keydown.arrowLeft)="select(Math.max(value() - 1, 1))"
        type="button"
      >
        <lucide-icon [img]="starIcon" [size]="sizeMap[size()]" />
      </button>
    }
  `,
})
export class LuiRatingComponent implements ControlValueAccessor {
  max = input(5);
  size = input<'sm' | 'md' | 'lg'>('md');
  readonly = input(false);

  value = signal(0);
  hoveredStar = signal(0);

  protected starIcon = Star;
  protected Math = Math;
  protected sizeMap: Record<string, number> = { sm: 16, md: 20, lg: 28 };

  stars = computed(() => Array.from({ length: this.max() }, (_, i) => i + 1));

  private onChange: (value: number) => void = () => {};
  private onTouched: () => void = () => {};

  select(val: number) {
    if (this.readonly()) return;
    this.value.set(val);
    this.onChange(val);
    this.onTouched();
  }

  writeValue(value: number) { this.value.set(value || 0); }
  registerOnChange(fn: (value: number) => void) { this.onChange = fn; }
  registerOnTouched(fn: () => void) { this.onTouched = fn; }
}
