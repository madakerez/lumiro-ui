import { BrnAccordion, BrnAccordionItem, BrnAccordionTrigger, BrnAccordionContent, BrnAccordionImports } from '@spartan-ng/brain/accordion';

// Accordion uses Spartan brain directives directly in templates.
// BrnAccordion manages open/close state, keyboard nav, and ARIA.
// BrnAccordionContent handles height animation and inert state.
//
// Usage:
//   <div brnAccordion type="single">
//     <div brnAccordionItem>
//       <button brnAccordionTrigger>Title</button>
//       <brn-accordion-content>Content here</brn-accordion-content>
//     </div>
//   </div>

export const LuiAccordionImports = [...BrnAccordionImports] as const;
export { BrnAccordion, BrnAccordionItem, BrnAccordionTrigger, BrnAccordionContent };
