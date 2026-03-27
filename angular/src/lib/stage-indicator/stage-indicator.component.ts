import { Component, input } from '@angular/core';

export interface StageItem {
  label: string;
  status: 'completed' | 'current' | 'upcoming';
}

@Component({
  selector: 'lui-stage-indicator',
  standalone: true,
  styles: `
    :host {
      display: block;
    }

    .stages {
      display: flex;
      align-items: center;
      gap: 0;
    }

    .stage {
      display: flex;
      align-items: center;
      gap: var(--lui-space-2);
    }

    .dot {
      width: 10px;
      height: 10px;
      border-radius: var(--lui-radius-full);
      flex-shrink: 0;
      background-color: var(--lui-color-neutral-300);
      border: 2px solid var(--lui-color-neutral-300);
    }

    .dot.completed {
      background-color: var(--lui-color-primary);
      border-color: var(--lui-color-primary);
    }

    .dot.current {
      background-color: var(--lui-bg-card);
      border-color: var(--lui-color-primary);
      box-shadow: 0 0 0 3px rgba(139, 90, 124, 0.2);
    }

    .label {
      font-size: var(--lui-text-xs);
      font-weight: var(--lui-weight-medium);
      color: var(--lui-fg-muted);
      white-space: nowrap;
    }

    .label.completed { color: var(--lui-color-primary); }
    .label.current { color: var(--lui-fg); font-weight: var(--lui-weight-semibold); }

    .connector {
      flex: 0 0 24px;
      height: 2px;
      background-color: var(--lui-color-neutral-200);
    }

    .connector.completed {
      background-color: var(--lui-color-primary);
    }
  `,
  template: `
    <div class="stages">
      @for (stage of stages(); track stage.label; let i = $index; let last = $last) {
        <div class="stage">
          <div class="dot" [class]="stage.status"></div>
          <span class="label" [class]="stage.status">{{ stage.label }}</span>
        </div>
        @if (!last) {
          <div class="connector" [class.completed]="stage.status === 'completed'"></div>
        }
      }
    </div>
  `,
})
export class LuiStageIndicatorComponent {
  stages = input<StageItem[]>([]);
}
