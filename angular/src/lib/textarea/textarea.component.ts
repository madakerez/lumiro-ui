import { Directive } from '@angular/core';

@Directive({
  selector: 'textarea[lui-textarea], textarea[luiTextarea]',
  standalone: true,
  host: {
    '[class.lui-textarea]': 'true',
  },
})
export class LuiTextareaDirective {}
