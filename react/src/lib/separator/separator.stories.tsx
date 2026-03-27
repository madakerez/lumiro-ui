import type { Meta, StoryObj } from '@storybook/react';
import { Separator } from './separator';

const meta: Meta<typeof Separator> = {
  title: 'Primitives/Separator',
  component: Separator,
  tags: ['autodocs'],
  argTypes: {
    orientation: { control: 'select', options: ['horizontal', 'vertical'] },
  },
};
export default meta;
type Story = StoryObj<typeof Separator>;

export const Horizontal: Story = {
  render: () => (
    <div style={{ width: 400 }}>
      <p style={{ marginBottom: 12 }}>Content above</p>
      <Separator orientation="horizontal" />
      <p style={{ marginTop: 12 }}>Content below</p>
    </div>
  ),
};

export const Vertical: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 0, height: 24 }}>
      <span>Left</span>
      <Separator orientation="vertical" style={{ margin: '0 12px', height: '100%' }} />
      <span>Right</span>
    </div>
  ),
};

export const InContent: Story = {
  render: () => (
    <div style={{ maxWidth: 400 }}>
      <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>Pipeline Stages</h3>
      <p style={{ fontSize: 14, color: 'var(--lui-fg-muted)', marginBottom: 16 }}>
        Configure the stages candidates go through.
      </p>
      <Separator />
      <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <span>1. Applied</span>
        <span>2. Screening</span>
        <span>3. Interview</span>
        <span>4. Offer</span>
      </div>
    </div>
  ),
};
