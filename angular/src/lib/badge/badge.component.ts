import { Component, input } from '@angular/core';

export type BadgeVariant = 'default' | 'secondary' | 'destructive' | 'outline' | 'success' | 'warning';

@Component({
  selector: 'lui-badge',
  standalone: true,
  host: {
    '[attr.data-variant]': 'variant()',
  },
  styleUrl: './badge.component.scss',
  template: `<ng-content />`,
})
export class LuiBadgeComponent {
  variant = input<BadgeVariant>('default');
}
