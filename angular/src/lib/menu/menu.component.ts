import { CdkMenu, CdkMenuItem, CdkMenuTrigger, CdkMenuGroup } from '@angular/cdk/menu';

// DropdownMenu via Angular CDK Menu (full ARIA, keyboard nav, submenus).
//
// Usage:
//   <button [cdkMenuTriggerFor]="menu">Actions</button>
//   <ng-template #menu>
//     <div class="lui-menu" cdkMenu>
//       <button class="lui-menu-item" cdkMenuItem>Edit</button>
//       <button class="lui-menu-item" cdkMenuItem>Delete</button>
//     </div>
//   </ng-template>

export const LuiMenuImports = [CdkMenu, CdkMenuItem, CdkMenuTrigger, CdkMenuGroup] as const;
export { CdkMenu, CdkMenuItem, CdkMenuTrigger, CdkMenuGroup };
