import { BrnAlertDialogImports } from '@spartan-ng/brain/alert-dialog';

// AlertDialog - confirmation that requires explicit action. Same ng-template pattern.
//
// Usage:
//   <brn-alert-dialog>
//     <button brnAlertDialogTrigger>Delete</button>
//     <ng-template brnAlertDialogOverlay />
//     <ng-template brnAlertDialogContent>
//       <div class="lui-dialog-content">
//         <h2 brnAlertDialogTitle>Are you sure?</h2>
//         <p brnAlertDialogDescription>This action cannot be undone.</p>
//         <div class="lui-dialog-footer">
//           <button brnAlertDialogClose>Cancel</button>
//           <button brnAlertDialogClose>Confirm</button>
//         </div>
//       </div>
//     </ng-template>
//   </brn-alert-dialog>

export const LuiAlertDialogImports = [...BrnAlertDialogImports] as const;
export { BrnAlertDialogImports } from '@spartan-ng/brain/alert-dialog';
