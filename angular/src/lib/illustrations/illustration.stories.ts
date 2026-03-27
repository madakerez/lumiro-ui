import type { Meta, StoryObj } from '@storybook/angular';
import { LuiIllustrationComponent, ILLUSTRATION_NAMES } from './illustration.component';

const meta: Meta<LuiIllustrationComponent> = {
  title: 'Assets/Illustrations',
  component: LuiIllustrationComponent,
  tags: ['autodocs'],
  argTypes: {
    name: {
      control: 'select',
      options: [...ILLUSTRATION_NAMES],
    },
  },
};
export default meta;

type Story = StoryObj<LuiIllustrationComponent>;

export const Default: Story = {
  args: { name: 'hiring' },
  render: args => ({
    props: args,
    template: `<lui-illustration [name]="name" style="width: 320px; height: 240px;" />`,
  }),
};

export const EmptyState: Story = {
  args: { name: 'empty' },
  render: args => ({
    props: args,
    template: `
      <div style="text-align: center; padding: 48px;">
        <lui-illustration [name]="name" style="width: 240px; height: 180px;" />
        <p style="margin-top: 16px; color: var(--lui-fg-muted); font-size: 14px;">No data to display</p>
      </div>
    `,
  }),
};

export const NotFound: Story = {
  args: { name: 'not-found' },
  render: args => ({
    props: args,
    template: `
      <div style="text-align: center; padding: 48px;">
        <lui-illustration [name]="name" style="width: 280px; height: 200px;" />
        <p style="margin-top: 16px; color: var(--lui-fg-secondary); font-weight: 500;">Page not found</p>
      </div>
    `,
  }),
};

const categories: Record<string, string[]> = {
  'HR / Recruitment': [
    'candidate', 'hiring', 'interview', 'job-offers', 'resume',
    'selecting-team', 'career-progress', 'agreement', 'certification',
    'checklist', 'fill-forms', 'feedback',
  ],
  'People / Teams': [
    'people-search', 'profile', 'team-collaboration', 'onboarding',
    'welcome', 'celebration',
  ],
  'App States': [
    'empty', 'no-data', 'not-found', 'server-down', 'confirmed',
    'completed-tasks', 'pending-approval', 'searching',
  ],
  'Authorization': ['login', 'forgot-password', 'access-denied'],
  'Features': ['analytics', 'preferences', 'filter', 'notify'],
};

export const Catalog: Story = {
  render: () => ({
    template: `
      ${Object.entries(categories)
        .map(
          ([category, names]) => `
        <h3 style="margin: 32px 0 16px; color: var(--lui-fg-secondary); font-size: 14px; text-transform: uppercase; letter-spacing: 0.05em;">${category}</h3>
        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; margin-bottom: 16px;">
          ${names
            .map(
              name => `
            <div style="text-align: center; padding: 16px; border: 1px solid var(--lui-border); border-radius: 8px;">
              <lui-illustration name="${name}" style="width: 160px; height: 120px;" />
              <p style="margin-top: 8px; font-size: 12px; color: var(--lui-fg-muted); font-family: monospace;">${name}</p>
            </div>
          `,
            )
            .join('')}
        </div>
      `,
        )
        .join('')}
    `,
  }),
};

export const Sizes: Story = {
  render: () => ({
    template: `
      <div style="display: flex; align-items: flex-end; gap: 32px;">
        <div style="text-align: center;">
          <lui-illustration name="hiring" style="width: 100px; height: 75px;" />
          <p style="font-size: 12px; color: var(--lui-fg-muted);">100x75</p>
        </div>
        <div style="text-align: center;">
          <lui-illustration name="hiring" style="width: 200px; height: 150px;" />
          <p style="font-size: 12px; color: var(--lui-fg-muted);">200x150</p>
        </div>
        <div style="text-align: center;">
          <lui-illustration name="hiring" style="width: 320px; height: 240px;" />
          <p style="font-size: 12px; color: var(--lui-fg-muted);">320x240</p>
        </div>
      </div>
    `,
  }),
};
