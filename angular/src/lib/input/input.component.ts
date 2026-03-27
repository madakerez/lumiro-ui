import { Directive } from '@angular/core';

@Directive({
  selector: 'input[lui-input], input[luiInput]',
  standalone: true,
  host: {
    '[class.lui-input]': 'true',
  },
})
export class LuiInputDirective {}
