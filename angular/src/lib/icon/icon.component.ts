import { Component, input } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';

// LucideIconData = readonly [tag: string, attrs: Record<string, string>][]
type IconData = readonly [string, Record<string, string>][];

@Component({
  selector: 'lui-icon',
  standalone: true,
  imports: [LucideAngularModule],
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      color: currentColor;
    }
  `,
  template: `<lucide-angular [img]="name()" [size]="sizeMap[size()]" [strokeWidth]="strokeWidth()" />`,
})
export class LuiIconComponent {
  name = input.required<IconData>();
  size = input<'xs' | 'sm' | 'md' | 'lg'>('md');
  strokeWidth = input(2);

  protected sizeMap: Record<string, number> = {
    xs: 14,
    sm: 16,
    md: 20,
    lg: 24,
  };
}
