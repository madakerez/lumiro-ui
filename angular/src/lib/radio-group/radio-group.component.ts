import { BrnRadioGroupImports } from '@spartan-ng/brain/radio-group';

// RadioGroup via Spartan brain. Handles ARIA, keyboard nav, CVA.
//
// Usage:
//   <div brnRadioGroup [(ngModel)]="value">
//     <div brnRadio value="opt1">
//       <label>Option 1</label>
//     </div>
//   </div>

export const LuiRadioGroupImports = [...BrnRadioGroupImports] as const;
export { BrnRadioGroupImports } from '@spartan-ng/brain/radio-group';
