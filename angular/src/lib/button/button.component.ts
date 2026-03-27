import { Directive, input } from '@angular/core';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'link';
export type ButtonSize = 'sm' | 'md' | 'lg';

@Directive({
  selector: 'button[lui-button], a[lui-button], button[luiButton], a[luiButton], button[luiBtn], a[luiBtn]',
  standalone: true,
  host: {
    '[attr.data-variant]': 'variant()',
    '[attr.data-size]': 'size()',
    '[attr.data-loading]': 'loading() || null',
    '[class.lui-button]': 'true',
  },
})
export class LuiButtonDirective {
  variant = input<ButtonVariant>('primary');
  size = input<ButtonSize>('md');
  loading = input(false);
}
