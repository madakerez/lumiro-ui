import type { Meta, StoryObj } from '@storybook/react';
import { Logo } from './logo';

const meta: Meta<typeof Logo> = {
  title: 'Brand/Logo',
  component: Logo,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['xs', 'sm', 'md', 'lg', 'xl'] },
    color: { control: 'color' },
  },
};
export default meta;
type Story = StoryObj<typeof Logo>;

export const Default: Story = {
  args: { size: 'md', color: '#1B2B4B' },
};

export const AllSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'end', gap: 24 }}>
      <div style={{ textAlign: 'center' }}>
        <Logo size="xs" color="#1B2B4B" />
        <div style={{ marginTop: 8, fontSize: 12, color: 'var(--lui-fg-muted)' }}>xs (16px)</div>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Logo size="sm" color="#1B2B4B" />
        <div style={{ marginTop: 8, fontSize: 12, color: 'var(--lui-fg-muted)' }}>sm (20px)</div>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Logo size="md" color="#1B2B4B" />
        <div style={{ marginTop: 8, fontSize: 12, color: 'var(--lui-fg-muted)' }}>md (28px)</div>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Logo size="lg" color="#1B2B4B" />
        <div style={{ marginTop: 8, fontSize: 12, color: 'var(--lui-fg-muted)' }}>lg (40px)</div>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Logo size="xl" color="#1B2B4B" />
        <div style={{ marginTop: 8, fontSize: 12, color: 'var(--lui-fg-muted)' }}>xl (56px)</div>
      </div>
    </div>
  ),
};

export const OnDarkBackground: Story = {
  render: () => (
    <div style={{ background: '#1B2B4B', padding: 32, borderRadius: 12, display: 'flex', alignItems: 'center', gap: 24 }}>
      <Logo size="lg" color="#FFFFFF" />
      <Logo size="md" color="#FFFFFF" />
      <Logo size="sm" color="#FFFFFF" />
    </div>
  ),
};

export const BrandColor: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
      <Logo size="lg" color="var(--lui-color-primary)" />
      <Logo size="lg" color="#1B2B4B" />
      <Logo size="lg" color="var(--lui-fg-muted)" />
    </div>
  ),
};

export const CurrentColor: Story = {
  render: () => (
    <div style={{ color: 'var(--lui-color-primary)', display: 'flex', alignItems: 'center', gap: 8 }}>
      <Logo size="md" />
      <span style={{ fontSize: 14, fontWeight: 500 }}>inherits parent color</span>
    </div>
  ),
};
