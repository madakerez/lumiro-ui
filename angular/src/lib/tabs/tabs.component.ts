import { BrnTabs, BrnTabsList, BrnTabsTrigger, BrnTabsContent } from '@spartan-ng/brain/tabs';

// Tabs uses Spartan brain directives directly in templates.
// Usage:
//   <div brnTabs="activeTab">
//     <div brnTabsList>
//       <button [brnTabsTrigger]="'tab1'">Tab 1</button>
//     </div>
//     <div [brnTabsContent]="'tab1'">Content 1</div>
//   </div>
//
// We export the brain directives + provide global SCSS for styling.

export const LuiTabsImports = [BrnTabs, BrnTabsList, BrnTabsTrigger, BrnTabsContent] as const;

export { BrnTabs, BrnTabsList, BrnTabsTrigger, BrnTabsContent };
