import { Component, input } from '@angular/core';

@Component({
  selector: 'lui-container',
  standalone: true,
  host: {
    '[attr.data-size]': 'size()',
  },
  styles: `
    :host {
      display: block;
      width: 100%;
      margin-left: auto;
      margin-right: auto;
      padding-left: var(--lui-space-4);
      padding-right: var(--lui-space-4);
    }
    :host([data-size='sm']) { max-width: 640px; }
    :host([data-size='md']) { max-width: 768px; }
    :host([data-size='lg']) { max-width: 1024px; }
    :host([data-size='xl']) { max-width: 1280px; }
    :host([data-size='full']) { max-width: 100%; }
  `,
  template: `<ng-content />`,
})
export class LuiContainerComponent {
  size = input<'sm' | 'md' | 'lg' | 'xl' | 'full'>('xl');
}
