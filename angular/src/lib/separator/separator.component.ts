import { Component, input } from '@angular/core';

@Component({
  selector: 'lui-separator',
  standalone: true,
  host: {
    role: 'separator',
    '[attr.aria-orientation]': 'orientation()',
    '[attr.data-orientation]': 'orientation()',
  },
  styleUrl: './separator.component.scss',
  template: '',
})
export class LuiSeparatorComponent {
  orientation = input<'horizontal' | 'vertical'>('horizontal');
}
