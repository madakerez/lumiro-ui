import { Component, input } from '@angular/core';
import { LuiBadgeComponent } from '../badge/badge.component';

export interface JobCardData {
  title: string;
  department?: string;
  location?: string;
  type?: string; // Full-time, Part-time, Contract
  candidateCount?: number;
  status?: 'draft' | 'active' | 'paused' | 'closed';
  postedDate?: string;
}

@Component({
  selector: 'lui-job-card',
  standalone: true,
  imports: [LuiBadgeComponent],
  host: {
    '[attr.data-status]': 'job().status || "active"',
  },
  styles: `
    :host {
      display: block;
      padding: var(--lui-space-5);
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

    .job-header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: var(--lui-space-3);
      margin-bottom: var(--lui-space-3);
    }

    .job-title {
      font-size: var(--lui-text-base);
      font-weight: var(--lui-weight-semibold);
      color: var(--lui-fg);
      line-height: var(--lui-leading-snug);
    }

    .job-meta {
      display: flex;
      align-items: center;
      gap: var(--lui-space-3);
      font-size: var(--lui-text-xs);
      color: var(--lui-fg-muted);
      flex-wrap: wrap;
    }

    .job-meta span {
      display: flex;
      align-items: center;
      gap: var(--lui-space-1);
    }

    .job-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-top: var(--lui-space-4);
      padding-top: var(--lui-space-3);
      border-top: 1px solid var(--lui-border);
      font-size: var(--lui-text-xs);
      color: var(--lui-fg-muted);
    }

    .candidate-count {
      font-weight: var(--lui-weight-semibold);
      color: var(--lui-fg);
    }
  `,
  template: `
    <div class="job-header">
      <div class="job-title">{{ job().title }}</div>
      @if (job().status) {
        <lui-badge [variant]="statusVariant">{{ statusLabel }}</lui-badge>
      }
    </div>

    <div class="job-meta">
      @if (job().department) { <span>{{ job().department }}</span> }
      @if (job().location) { <span>{{ job().location }}</span> }
      @if (job().type) { <span>{{ job().type }}</span> }
    </div>

    <div class="job-footer">
      <span>
        <span class="candidate-count">{{ job().candidateCount ?? 0 }}</span> candidates
      </span>
      @if (job().postedDate) {
        <span>Posted {{ job().postedDate }}</span>
      }
    </div>
  `,
})
export class LuiJobCardComponent {
  job = input.required<JobCardData>();

  get statusVariant(): 'success' | 'secondary' | 'warning' | 'destructive' {
    switch (this.job().status) {
      case 'active': return 'success';
      case 'draft': return 'secondary';
      case 'paused': return 'warning';
      case 'closed': return 'destructive';
      default: return 'secondary';
    }
  }

  get statusLabel(): string {
    const s = this.job().status;
    if (!s) return '';
    return s.charAt(0).toUpperCase() + s.slice(1);
  }
}
