import type { Meta, StoryObj } from '@storybook/angular';
import { Component } from '@angular/core';
import { AVATAR_COUNT, getAvatarUrl, getAvatarUrlFromSeed } from './avatars';

@Component({
  selector: 'lui-avatar-gallery-story',
  standalone: true,
  template: `
    <h3 style="margin: 0 0 16px; color: var(--lui-fg-secondary); font-size: 14px; text-transform: uppercase; letter-spacing: 0.05em;">
      Demo avatars ({{ count }} photos)
    </h3>
    <div style="display: grid; grid-template-columns: repeat(10, 1fr); gap: 12px;">
      @for (i of indices; track i) {
        <div style="text-align: center;">
          <img
            [src]="getUrl(i)"
            [alt]="'Avatar ' + i"
            style="width: 64px; height: 64px; border-radius: 50%; object-fit: cover; border: 2px solid var(--lui-border);"
          />
          <p style="margin-top: 4px; font-size: 10px; color: var(--lui-fg-muted);">{{ i }}</p>
        </div>
      }
    </div>

    <h3 style="margin: 32px 0 16px; color: var(--lui-fg-secondary); font-size: 14px; text-transform: uppercase; letter-spacing: 0.05em;">
      Seed-based (deterministic)
    </h3>
    <div style="display: flex; gap: 16px; flex-wrap: wrap;">
      @for (name of sampleNames; track name) {
        <div style="text-align: center;">
          <img
            [src]="getUrlFromSeed(name)"
            [alt]="name"
            style="width: 48px; height: 48px; border-radius: 50%; object-fit: cover; border: 2px solid var(--lui-border);"
          />
          <p style="margin-top: 4px; font-size: 11px; color: var(--lui-fg-muted);">{{ name }}</p>
        </div>
      }
    </div>
  `,
})
class AvatarGalleryStoryComponent {
  count = AVATAR_COUNT;
  indices = Array.from({ length: AVATAR_COUNT }, (_, i) => i + 1);
  sampleNames = [
    'Jan Kowalski',
    'Anna Nowak',
    'Kenji Tanaka',
    'Maria Garcia',
    'James Smith',
    'Fatima Al-Hassan',
    'Chen Wei',
    'Olga Petrova',
    'Samuel Okafor',
    'Priya Sharma',
  ];

  getUrl = getAvatarUrl;
  getUrlFromSeed = getAvatarUrlFromSeed;
}

const meta: Meta<AvatarGalleryStoryComponent> = {
  title: 'Assets/Avatars',
  component: AvatarGalleryStoryComponent,
  tags: ['autodocs'],
};
export default meta;

type Story = StoryObj<AvatarGalleryStoryComponent>;

export const Gallery: Story = {};
