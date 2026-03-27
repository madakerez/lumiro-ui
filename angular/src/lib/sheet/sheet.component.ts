import { BrnSheetImports } from '@spartan-ng/brain/sheet';

// Sheet (Drawer) - slides in from side. Uses same pattern as Dialog (ng-template).
//
// Usage:
//   <brn-sheet side="right">
//     <button brnSheetTrigger>Open</button>
//     <ng-template brnSheetOverlay />
//     <ng-template brnSheetContent>
//       <div class="lui-sheet-content">
//         <h2 brnSheetTitle>Title</h2>
//         <p brnSheetDescription>Description</p>
//         ...
//         <button brnSheetClose>Close</button>
//       </div>
//     </ng-template>
//   </brn-sheet>

export const LuiSheetImports = [...BrnSheetImports] as const;
export {
  BrnSheetImports,
} from '@spartan-ng/brain/sheet';
