import {
  BrnDialog, BrnDialogTrigger, BrnDialogContent, BrnDialogOverlay,
  BrnDialogClose, BrnDialogTitle, BrnDialogDescription, BrnDialogImports,
} from '@spartan-ng/brain/dialog';

// Dialog uses Spartan brain directives directly.
// BrnDialogContent and BrnDialogOverlay require <ng-template>.
//
// Usage:
//   <brn-dialog>
//     <button brnDialogTrigger>Open</button>
//     <ng-template brnDialogOverlay />
//     <ng-template brnDialogContent>
//       <div class="lui-dialog-content">
//         <div class="lui-dialog-header">
//           <h2 brnDialogTitle>Title</h2>
//           <p brnDialogDescription>Description</p>
//         </div>
//         <div class="lui-dialog-body">...</div>
//         <div class="lui-dialog-footer">
//           <button brnDialogClose>Cancel</button>
//         </div>
//       </div>
//     </ng-template>
//   </brn-dialog>

export const LuiDialogImports = [...BrnDialogImports] as const;
export { BrnDialog, BrnDialogTrigger, BrnDialogContent, BrnDialogOverlay, BrnDialogClose, BrnDialogTitle, BrnDialogDescription };
