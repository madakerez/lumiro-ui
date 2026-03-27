import { Component, input } from '@angular/core';

@Component({
  selector: 'lui-form-field',
  standalone: true,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: var(--lui-space-1);
    }

    .label-row {
      display: flex;
      align-items: center;
      gap: var(--lui-space-1);
    }

    label {
      font-family: var(--lui-font-sans);
      font-size: var(--lui-text-sm);
      font-weight: var(--lui-weight-medium);
      color: var(--lui-fg);
    }

    .required-mark {
      color: var(--lui-color-error-dark);
      font-weight: var(--lui-weight-semibold);
    }

    .description {
      font-size: var(--lui-text-xs);
      color: var(--lui-fg-muted);
      line-height: var(--lui-leading-normal);
    }

    .error {
      font-size: var(--lui-text-xs);
      color: var(--lui-color-error-dark);
      line-height: var(--lui-leading-normal);
    }
  `,
  template: `
    <div class="label-row">
      @if (label()) {
        <label [attr.for]="fieldId()">
          {{ label() }}
          @if (required()) {
            <span class="required-mark">*</span>
          }
        </label>
      }
    </div>
    <ng-content />
    @if (description() && !error()) {
      <div class="description">{{ description() }}</div>
    }
    @if (error()) {
      <div class="error" role="alert">{{ error() }}</div>
    }
  `,
})
export class LuiFormFieldComponent {
  label = input('');
  description = input('');
  error = input('');
  required = input(false);
  fieldId = input('');
}
