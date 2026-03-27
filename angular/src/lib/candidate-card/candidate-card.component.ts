import { Component, input } from '@angular/core';
import { LuiAvatarComponent } from '../avatar/avatar.component';
import { LuiBadgeComponent } from '../badge/badge.component';

export interface CandidateCardData {
  name: string;
  role?: string;
  avatar?: string;
  stage?: string;
  stageVariant?: 'default' | 'secondary' | 'success' | 'warning' | 'destructive';
  tags?: string[];
  appliedDate?: string;
  source?: string;
}

@Component({
  selector: 'lui-candidate-card',
  standalone: true,
  imports: [LuiAvatarComponent, LuiBadgeComponent],
  styles: `
    :host {
      display: block;
      padding: var(--lui-space-4);
      border: 1px solid var(--lui-border);
      border-radius: var(--lui-radius-lg);
      background-color: var(--lui-bg-card);
      cursor: pointer;
      transition:
        box-shadow var(--lui-duration-normal) var(--lui-ease-default),
        border-color var(--lui-duration-normal) var(--lui-ease-default);
    }

    :host(:hover) {
      box-shadow: var(--lui-shadow-md);
      border-color: var(--lui-border-strong);
    }

    .card-header {
      display: flex;
      align-items: center;
      gap: var(--lui-space-3);
      margin-bottom: var(--lui-space-3);
    }

    .card-info {
      flex: 1;
      min-width: 0;
    }

    .card-name {
      font-size: var(--lui-text-sm);
      font-weight: var(--lui-weight-semibold);
      color: var(--lui-fg);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .card-role {
      font-size: var(--lui-text-xs);
      color: var(--lui-fg-muted);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .card-meta {
      display: flex;
      align-items: center;
      gap: var(--lui-space-2);
      margin-bottom: var(--lui-space-3);
    }

    .card-date {
      font-size: var(--lui-text-xs);
      color: var(--lui-fg-muted);
    }

    .card-tags {
      display: flex;
      gap: var(--lui-space-1);
      flex-wrap: wrap;
    }

    .tag {
      font-size: 10px;
      color: var(--lui-fg-muted);
      background-color: var(--lui-bg-muted);
      padding: 2px var(--lui-space-2);
      border-radius: var(--lui-radius-sm);
      border: 1px solid var(--lui-border);
    }

    .card-footer {
      margin-top: var(--lui-space-3);
    }
  `,
  template: `
    <div class="card-header">
      <lui-avatar [fallback]="candidate().name" [src]="candidate().avatar || ''" size="sm" />
      <div class="card-info">
        <div class="card-name">{{ candidate().name }}</div>
        @if (candidate().role) {
          <div class="card-role">{{ candidate().role }}</div>
        }
      </div>
    </div>

    @if (candidate().stage || candidate().appliedDate) {
      <div class="card-meta">
        @if (candidate().stage) {
          <lui-badge [variant]="candidate().stageVariant || 'default'">{{ candidate().stage }}</lui-badge>
        }
        @if (candidate().appliedDate) {
          <span class="card-date">{{ candidate().appliedDate }}</span>
        }
      </div>
    }

    @if (candidate().tags?.length) {
      <div class="card-tags">
        @for (tag of candidate().tags; track tag) {
          <span class="tag">{{ tag }}</span>
        }
      </div>
    }

    <div class="card-footer">
      <ng-content />
    </div>
  `,
})
export class LuiCandidateCardComponent {
  candidate = input.required<CandidateCardData>();
}
