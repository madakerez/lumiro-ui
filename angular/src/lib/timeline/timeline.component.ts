import { Component, input } from '@angular/core';

@Component({
  selector: 'lui-timeline',
  standalone: true,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 0;
    }
  `,
  template: `<ng-content />`,
})
export class LuiTimelineComponent {}

export type TimelineVariant = 'default' | 'success' | 'warning' | 'error' | 'info';

@Component({
  selector: 'lui-timeline-item',
  standalone: true,
  host: {
    '[attr.data-variant]': 'variant()',
  },
  styles: `
    :host {
      display: flex;
      gap: var(--lui-space-3);
      position: relative;
      padding-bottom: var(--lui-space-6);
    }

    :host:last-child { padding-bottom: 0; }
    :host:last-child .line { display: none; }

    .indicator {
      display: flex;
      flex-direction: column;
      align-items: center;
      flex-shrink: 0;
    }

    .dot {
      width: 10px;
      height: 10px;
      border-radius: var(--lui-radius-full);
      background-color: var(--lui-color-neutral-300);
      flex-shrink: 0;
      margin-top: 5px;
    }

    :host([data-variant='success']) .dot { background-color: var(--lui-color-success-dark); }
    :host([data-variant='warning']) .dot { background-color: var(--lui-color-warning-dark); }
    :host([data-variant='error']) .dot { background-color: var(--lui-color-error-dark); }
    :host([data-variant='info']) .dot { background-color: var(--lui-color-info-dark); }

    .line {
      width: 1px;
      flex: 1;
      background-color: var(--lui-border);
      margin-top: var(--lui-space-1);
    }

    .content {
      flex: 1;
      min-width: 0;
    }
  `,
  template: `
    <div class="indicator">
      <div class="dot"></div>
      <div class="line"></div>
    </div>
    <div class="content">
      <ng-content />
    </div>
  `,
})
export class LuiTimelineItemComponent {
  variant = input<TimelineVariant>('default');
}

@Component({
  selector: 'lui-timeline-title',
  standalone: true,
  styles: `
    :host {
      display: block;
      font-size: var(--lui-text-sm);
      font-weight: var(--lui-weight-medium);
      color: var(--lui-fg);
    }
  `,
  template: `<ng-content />`,
})
export class LuiTimelineTitleComponent {}

@Component({
  selector: 'lui-timeline-time',
  standalone: true,
  styles: `
    :host {
      display: block;
      font-size: var(--lui-text-xs);
      color: var(--lui-fg-muted);
      margin-top: var(--lui-space-0-5);
    }
  `,
  template: `<ng-content />`,
})
export class LuiTimelineTimeComponent {}

@Component({
  selector: 'lui-timeline-description',
  standalone: true,
  styles: `
    :host {
      display: block;
      font-size: var(--lui-text-sm);
      color: var(--lui-fg-secondary);
      margin-top: var(--lui-space-1);
      line-height: var(--lui-leading-relaxed);
    }
  `,
  template: `<ng-content />`,
})
export class LuiTimelineDescriptionComponent {}
