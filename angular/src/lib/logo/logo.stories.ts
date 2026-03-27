import type { Meta, StoryObj } from '@storybook/angular';
import { LuiLogoComponent } from './logo.component';

const meta: Meta<LuiLogoComponent> = {
  title: 'Brand/Logo',
  component: LuiLogoComponent,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['xs', 'sm', 'md', 'lg', 'xl'] },
    color: { control: 'color' },
  },
};
export default meta;

type Story = StoryObj<LuiLogoComponent>;

export const Default: Story = {
  args: {
    size: 'md',
    color: '#1B2B4B',
  },
};

export const AllSizes: Story = {
  render: () => ({
    template: `
      <div style="display: flex; align-items: end; gap: 24px;">
        <div style="text-align: center;">
          <lui-logo size="xs" color="#1B2B4B" />
          <div style="margin-top: 8px; font-size: 12px; color: var(--lui-fg-muted);">xs (16px)</div>
        </div>
        <div style="text-align: center;">
          <lui-logo size="sm" color="#1B2B4B" />
          <div style="margin-top: 8px; font-size: 12px; color: var(--lui-fg-muted);">sm (20px)</div>
        </div>
        <div style="text-align: center;">
          <lui-logo size="md" color="#1B2B4B" />
          <div style="margin-top: 8px; font-size: 12px; color: var(--lui-fg-muted);">md (28px)</div>
        </div>
        <div style="text-align: center;">
          <lui-logo size="lg" color="#1B2B4B" />
          <div style="margin-top: 8px; font-size: 12px; color: var(--lui-fg-muted);">lg (40px)</div>
        </div>
        <div style="text-align: center;">
          <lui-logo size="xl" color="#1B2B4B" />
          <div style="margin-top: 8px; font-size: 12px; color: var(--lui-fg-muted);">xl (56px)</div>
        </div>
      </div>
    `,
  }),
};

export const OnDarkBackground: Story = {
  render: () => ({
    template: `
      <div style="background: #1B2B4B; padding: 32px; border-radius: 12px; display: flex; align-items: center; gap: 24px;">
        <lui-logo size="lg" color="#FFFFFF" />
        <lui-logo size="md" color="#FFFFFF" />
        <lui-logo size="sm" color="#FFFFFF" />
      </div>
    `,
  }),
};

export const BrandColor: Story = {
  render: () => ({
    template: `
      <div style="display: flex; align-items: center; gap: 24px;">
        <lui-logo size="lg" color="var(--lui-color-primary)" />
        <lui-logo size="lg" color="#1B2B4B" />
        <lui-logo size="lg" color="var(--lui-fg-muted)" />
      </div>
    `,
  }),
};

export const CurrentColor: Story = {
  render: () => ({
    template: `
      <div style="color: var(--lui-color-primary); display: flex; align-items: center; gap: 8px;">
        <lui-logo size="md" />
        <span style="font-size: 14px; font-weight: 500;">inherits parent color</span>
      </div>
    `,
  }),
};
