import { Component, ElementRef, input, effect, inject, ViewEncapsulation } from '@angular/core';

export const ILLUSTRATION_NAMES = [
  // HR / Recruitment
  'candidate',
  'hiring',
  'interview',
  'job-offers',
  'resume',
  'selecting-team',
  'career-progress',
  'agreement',
  'certification',
  'checklist',
  'fill-forms',
  'feedback',

  // People / Teams
  'people-search',
  'profile',
  'team-collaboration',
  'onboarding',
  'welcome',
  'celebration',

  // App states
  'empty',
  'no-data',
  'not-found',
  'server-down',
  'confirmed',
  'completed-tasks',
  'pending-approval',
  'searching',

  // Auth
  'login',
  'forgot-password',
  'access-denied',

  // Features
  'analytics',
  'preferences',
  'filter',
  'notify',
] as const;

export type IllustrationName = (typeof ILLUSTRATION_NAMES)[number];

const svgCache = new Map<string, string>();

@Component({
  selector: 'lui-illustration',
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  styleUrl: './illustration.component.scss',
  template: '',
  host: {
    role: 'img',
    '[attr.aria-label]': 'alt() || name()',
    '[attr.data-name]': 'name()',
  },
})
export class LuiIllustrationComponent {
  name = input.required<IllustrationName>();
  alt = input<string>();

  private el = inject(ElementRef);

  constructor() {
    effect(() => {
      const name = this.name();
      this.loadSvg(name);
    });
  }

  private async loadSvg(name: string): Promise<void> {
    const cached = svgCache.get(name);
    if (cached) {
      this.el.nativeElement.innerHTML = cached;
      return;
    }

    try {
      const response = await fetch(`assets/illustrations/${name}.svg`);
      if (!response.ok) return;

      const svg = await response.text();
      svgCache.set(name, svg);
      this.el.nativeElement.innerHTML = svg;
    } catch {
      // Silently fail - illustration is decorative
    }
  }
}
