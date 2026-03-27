import {
  BrnSelect, BrnSelectContent, BrnSelectTrigger, BrnSelectOption,
  BrnSelectValue, BrnSelectGroup, BrnSelectLabel, BrnSelectImports,
} from '@spartan-ng/brain/select';

// Select uses Spartan brain components directly in templates.
// BrnSelect is a component (not directive) with selector: brn-select, hlm-select
//
// Usage:
//   <brn-select placeholder="Wybierz..." [(value)]="selected">
//     <button brnSelectTrigger class="lui-select-trigger">
//       <brn-select-value />
//     </button>
//     <brn-select-content class="lui-select-content">
//       <div brnOption value="opt1">Option 1</div>
//       <div brnOption value="opt2">Option 2</div>
//     </brn-select-content>
//   </brn-select>

export const LuiSelectImports = [...BrnSelectImports] as const;
export { BrnSelect, BrnSelectContent, BrnSelectTrigger, BrnSelectOption, BrnSelectValue, BrnSelectGroup, BrnSelectLabel };
