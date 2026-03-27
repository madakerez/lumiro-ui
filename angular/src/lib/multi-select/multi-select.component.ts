import { Component, input, signal, computed, forwardRef } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { LucideAngularModule, X } from 'lucide-angular';

@Component({
  selector: 'lui-multi-select',
  standalone: true,
  imports: [LucideAngularModule],
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => LuiMultiSelectComponent), multi: true },
  ],
  styles: `
    :host { display: block; }

    .container {
      display: flex;
      flex-wrap: wrap;
      gap: var(--lui-space-1);
      padding: var(--lui-space-1-5) var(--lui-space-2);
      border: 1px solid var(--lui-input-border);
      border-radius: var(--lui-radius-md);
      background-color: var(--lui-input-bg);
      min-height: 40px;
      cursor: text;
      transition: border-color var(--lui-duration-normal) var(--lui-ease-default);

      &:focus-within {
        border-color: var(--lui-border-focus);
        box-shadow: 0 0 0 3px rgba(139, 90, 124, 0.1);
      }
    }

    .tag {
      display: inline-flex;
      align-items: center;
      gap: var(--lui-space-1);
      padding: var(--lui-space-0-5) var(--lui-space-2);
      background-color: var(--lui-bg-muted);
      border-radius: var(--lui-radius-sm);
      font-size: var(--lui-text-xs);
      font-weight: var(--lui-weight-medium);
      color: var(--lui-fg);
    }

    .tag-remove {
      display: flex;
      align-items: center;
      border: none;
      background: transparent;
      padding: 0;
      cursor: pointer;
      color: var(--lui-fg-muted);
      border-radius: var(--lui-radius-sm);
      &:hover { color: var(--lui-color-error-dark); }
    }

    .input {
      flex: 1;
      min-width: 80px;
      border: none;
      outline: none;
      background: transparent;
      font-family: var(--lui-font-sans);
      font-size: var(--lui-text-sm);
      color: var(--lui-fg);
      padding: var(--lui-space-0-5) 0;
      &::placeholder { color: var(--lui-input-placeholder); }
    }

    .dropdown {
      position: absolute;
      z-index: var(--lui-z-dropdown);
      margin-top: var(--lui-space-1);
      width: 100%;
      background-color: var(--lui-bg-card);
      border: 1px solid var(--lui-border);
      border-radius: var(--lui-radius-md);
      box-shadow: var(--lui-shadow-lg);
      max-height: 200px;
      overflow-y: auto;
      padding: var(--lui-space-1);
    }

    .option {
      display: flex;
      align-items: center;
      padding: var(--lui-space-2) var(--lui-space-3);
      font-size: var(--lui-text-sm);
      color: var(--lui-fg);
      cursor: pointer;
      border-radius: var(--lui-radius-sm);
      &:hover { background-color: var(--lui-bg-muted); }
    }

    .option.selected {
      color: var(--lui-color-primary);
      font-weight: var(--lui-weight-medium);
    }

    .no-results {
      padding: var(--lui-space-3);
      font-size: var(--lui-text-sm);
      color: var(--lui-fg-muted);
      text-align: center;
    }

    .wrapper { position: relative; }
  `,
  template: `
    <div class="wrapper">
      <div class="container" (click)="inputEl.focus()">
        @for (item of selectedItems(); track item) {
          <span class="tag">
            {{ item }}
            <button class="tag-remove" (click)="remove(item); $event.stopPropagation()">
              <lucide-icon [img]="xIcon" [size]="12" />
            </button>
          </span>
        }
        <input #inputEl class="input"
          [placeholder]="selectedItems().size === 0 ? placeholder() : ''"
          [value]="search()"
          (input)="search.set(inputEl.value); showDropdown.set(true)"
          (focus)="showDropdown.set(true)"
          (blur)="onBlur()"
          (keydown.backspace)="!search() && removeLast()"
        />
      </div>

      @if (showDropdown() && filteredOptions().length > 0) {
        <div class="dropdown">
          @for (opt of filteredOptions(); track opt) {
            <div class="option" [class.selected]="selectedItems().has(opt)"
                 (mousedown)="toggle(opt); $event.preventDefault()">
              {{ opt }}
            </div>
          }
        </div>
      }
      @if (showDropdown() && filteredOptions().length === 0 && search()) {
        <div class="dropdown">
          <div class="no-results">Brak wynikow dla "{{ search() }}"</div>
        </div>
      }
    </div>
  `,
})
export class LuiMultiSelectComponent implements ControlValueAccessor {
  options = input<string[]>([]);
  placeholder = input('Wybierz...');

  selectedItems = signal(new Set<string>());
  search = signal('');
  showDropdown = signal(false);

  protected xIcon = X;

  filteredOptions = computed(() => {
    const q = this.search().toLowerCase();
    return this.options().filter(o => o.toLowerCase().includes(q));
  });

  private onChange: (value: string[]) => void = () => {};
  private onTouched: () => void = () => {};

  toggle(item: string) {
    this.selectedItems.update(set => {
      const next = new Set(set);
      next.has(item) ? next.delete(item) : next.add(item);
      return next;
    });
    this.search.set('');
    this.emitChange();
  }

  remove(item: string) {
    this.selectedItems.update(set => { const next = new Set(set); next.delete(item); return next; });
    this.emitChange();
  }

  removeLast() {
    const items = [...this.selectedItems()];
    if (items.length) this.remove(items[items.length - 1]!);
  }

  onBlur() {
    setTimeout(() => this.showDropdown.set(false), 150);
    this.onTouched();
  }

  private emitChange() {
    this.onChange([...this.selectedItems()]);
  }

  writeValue(value: string[]) { this.selectedItems.set(new Set(value || [])); }
  registerOnChange(fn: (value: string[]) => void) { this.onChange = fn; }
  registerOnTouched(fn: () => void) { this.onTouched = fn; }
}
