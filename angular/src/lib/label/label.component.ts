import { Directive } from '@angular/core';

@Directive({
  selector: 'label[lui-label], label[luiLabel]',
  standalone: true,
  host: {
    class: 'lui-label',
    '[style.fontFamily]': '"var(--lui-font-sans)"',
    '[style.fontSize]': '"var(--lui-text-sm)"',
    '[style.fontWeight]': '"var(--lui-weight-medium)"',
    '[style.lineHeight]': '"var(--lui-leading-normal)"',
    '[style.color]': '"var(--lui-fg)"',
    '[style.display]': '"inline-block"',
  },
})
export class LuiLabelDirective {}
