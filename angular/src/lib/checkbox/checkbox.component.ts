import { Component, input, signal, forwardRef } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { LucideAngularModule, Check, Minus } from 'lucide-angular';

@Component({
  selector: 'lui-checkbox',
  standalone: true,
  imports: [LucideAngularModule],
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => LuiCheckboxComponent), multi: true },
  ],
  host: {
    '(click)': 'toggle()',
    '(keydown.space)': 'toggle(); $event.preventDefault()',
    '[attr.role]': '"checkbox"',
    '[attr.aria-checked]': 'indeterminate() ? "mixed" : checked()',
    '[attr.aria-disabled]': 'disabled()',
    '[attr.tabindex]': 'disabled() ? -1 : 0',
    '[attr.data-state]': 'indeterminate() ? "indeterminate" : checked() ? "checked" : "unchecked"',
    '[attr.data-disabled]': 'disabled() || null',
  },
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 18px;
      height: 18px;
      border: 1.5px solid var(--lui-border-strong);
      border-radius: 4px;
      cursor: pointer;
      transition:
        background-color var(--lui-duration-fast) var(--lui-ease-default),
        border-color var(--lui-duration-fast) var(--lui-ease-default);
      flex-shrink: 0;
    }

    :host(:focus-visible) {
      outline: none;
      box-shadow: 0 0 0 2px var(--lui-ring-offset), 0 0 0 4px var(--lui-ring);
    }

    :host([data-state='checked']),
    :host([data-state='indeterminate']) {
      background-color: var(--lui-color-primary);
      border-color: var(--lui-color-primary);
      color: #fff;
    }

    :host([data-disabled]) {
      opacity: 0.5;
      cursor: not-allowed;
    }

    lucide-icon { display: flex; }
  `,
  template: `
    @if (indeterminate()) {
      <lucide-icon [img]="minusIcon" [size]="12" [strokeWidth]="3" />
    } @else if (checked()) {
      <lucide-icon [img]="checkIcon" [size]="12" [strokeWidth]="3" />
    }
  `,
})
export class LuiCheckboxComponent implements ControlValueAccessor {
  checked = signal(false);
  indeterminate = input(false);
  disabled = input(false);

  protected checkIcon = Check;
  protected minusIcon = Minus;

  private onChange: (value: boolean) => void = () => {};
  private onTouched: () => void = () => {};

  toggle() {
    if (this.disabled()) return;
    this.checked.update(v => !v);
    this.onChange(this.checked());
    this.onTouched();
  }

  writeValue(value: boolean) { this.checked.set(!!value); }
  registerOnChange(fn: (value: boolean) => void) { this.onChange = fn; }
  registerOnTouched(fn: () => void) { this.onTouched = fn; }
}
