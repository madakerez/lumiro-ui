import { BrnTooltip } from '@spartan-ng/brain/tooltip';

// BrnTooltip is an attribute directive: [brnTooltip]="'tooltip text'"
// It dynamically creates an overlay with the tooltip content.
//
// Usage:
//   <button [brnTooltip]="'Dodaj kandydata'" position="above">Click</button>

export const LuiTooltipImports = [BrnTooltip] as const;
export { BrnTooltip };
