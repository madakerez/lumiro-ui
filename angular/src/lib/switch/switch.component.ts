import { Component, input, signal, forwardRef } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'lui-switch',
  standalone: true,
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => LuiSwitchComponent), multi: true },
  ],
  host: {
    '(click)': 'toggle()',
    '(keydown.space)': 'toggle(); $event.preventDefault()',
    '[attr.role]': '"switch"',
    '[attr.aria-checked]': 'checked()',
    '[attr.aria-disabled]': 'disabled()',
    '[attr.tabindex]': 'disabled() ? -1 : 0',
    '[attr.data-state]': 'checked() ? "checked" : "unchecked"',
    '[attr.data-disabled]': 'disabled() || null',
  },
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      width: 40px;
      height: 22px;
      border-radius: var(--lui-radius-full);
      background-color: var(--lui-color-neutral-300);
      cursor: pointer;
      transition: background-color var(--lui-duration-normal) var(--lui-ease-default);
      flex-shrink: 0;
      padding: 2px;
    }

    :host(:focus-visible) {
      outline: none;
      box-shadow: 0 0 0 2px var(--lui-ring-offset), 0 0 0 4px var(--lui-ring);
    }

    :host([data-state='checked']) {
      background-color: var(--lui-color-primary);
    }

    :host([data-disabled]) {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .thumb {
      width: 18px;
      height: 18px;
      border-radius: var(--lui-radius-full);
      background-color: #fff;
      box-shadow: var(--lui-shadow-xs);
      transition: transform var(--lui-duration-normal) var(--lui-ease-default);
    }

    :host([data-state='checked']) .thumb {
      transform: translateX(18px);
    }
  `,
  template: `<div class="thumb"></div>`,
})
export class LuiSwitchComponent implements ControlValueAccessor {
  checked = signal(false);
  disabled = input(false);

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
