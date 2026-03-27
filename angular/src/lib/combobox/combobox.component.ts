import { BrnComboboxImports } from '@spartan-ng/brain/combobox';

// Combobox = searchable select using Spartan brain.
// BrnCombobox provides: input search, filtering, keyboard nav, single/multi select.
//
// Usage (single):
//   <div brnCombobox>
//     <div brnComboboxAnchor>
//       <div brnComboboxInputWrapper>
//         <input brnComboboxInput placeholder="Szukaj..." />
//       </div>
//       <button brnComboboxTrigger></button>
//     </div>
//     <div brnComboboxContent>
//       <div brnComboboxList>
//         <div brnComboboxItem [value]="'val1'">Label 1</div>
//         <div brnComboboxItem [value]="'val2'">Label 2</div>
//         <div brnComboboxEmpty>Brak wynikow</div>
//       </div>
//     </div>
//   </div>

export const LuiComboboxImports = [...BrnComboboxImports] as const;
export {
  BrnComboboxImports,
} from '@spartan-ng/brain/combobox';
