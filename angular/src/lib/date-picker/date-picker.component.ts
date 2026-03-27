import { Component, input, signal, forwardRef } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { LucideAngularModule, Calendar } from 'lucide-angular';

@Component({
  selector: 'lui-date-picker',
  standalone: true,
  imports: [LucideAngularModule],
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => LuiDatePickerComponent), multi: true },
  ],
  styles: `
    :host { display: block; }

    .date-input-wrapper {
      display: flex;
      align-items: center;
      height: 40px;
      border: 1px solid var(--lui-input-border);
      border-radius: var(--lui-radius-md);
      background-color: var(--lui-input-bg);
      overflow: hidden;
      transition:
        border-color var(--lui-duration-normal) var(--lui-ease-default),
        box-shadow var(--lui-duration-normal) var(--lui-ease-default);

      &:focus-within {
        border-color: var(--lui-border-focus);
        box-shadow: 0 0 0 3px rgba(139, 90, 124, 0.1);
      }
    }

    .icon {
      display: flex;
      align-items: center;
      padding: 0 var(--lui-space-3);
      color: var(--lui-fg-muted);
      flex-shrink: 0;
    }

    input {
      flex: 1;
      border: none;
      outline: none;
      background: transparent;
      font-family: var(--lui-font-sans);
      font-size: var(--lui-text-sm);
      color: var(--lui-fg);
      padding: 0 var(--lui-space-3) 0 0;
      height: 100%;

      &::placeholder { color: var(--lui-input-placeholder); }

      &::-webkit-calendar-picker-indicator {
        cursor: pointer;
        opacity: 0.5;
        &:hover { opacity: 1; }
      }
    }

    :host([data-disabled]) .date-input-wrapper {
      opacity: 0.5;
      cursor: not-allowed;
    }
  `,
  template: `
    <div class="date-input-wrapper">
      <div class="icon">
        <lucide-icon [img]="calendarIcon" [size]="16" />
      </div>
      <input
        type="date"
        [value]="value()"
        [min]="min()"
        [max]="max()"
        [placeholder]="placeholder()"
        [disabled]="disabled()"
        (change)="onInput($event)"
      />
    </div>
  `,
})
export class LuiDatePickerComponent implements ControlValueAccessor {
  min = input('');
  max = input('');
  placeholder = input('Wybierz date...');
  disabled = input(false);

  value = signal('');
  protected calendarIcon = Calendar;

  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};

  onInput(event: Event) {
    const val = (event.target as HTMLInputElement).value;
    this.value.set(val);
    this.onChange(val);
    this.onTouched();
  }

  writeValue(value: string) { this.value.set(value || ''); }
  registerOnChange(fn: (value: string) => void) { this.onChange = fn; }
  registerOnTouched(fn: () => void) { this.onTouched = fn; }
}
