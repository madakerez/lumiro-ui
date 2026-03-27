import { BrnPopoverImports } from '@spartan-ng/brain/popover';

// Popover - floating panel attached to trigger. Same ng-template pattern.
//
// Usage:
//   <brn-popover>
//     <button brnPopoverTrigger>Open</button>
//     <ng-template brnPopoverContent>
//       <div class="lui-popover-content">...</div>
//     </ng-template>
//   </brn-popover>

export const LuiPopoverImports = [...BrnPopoverImports] as const;
export { BrnPopoverImports } from '@spartan-ng/brain/popover';
