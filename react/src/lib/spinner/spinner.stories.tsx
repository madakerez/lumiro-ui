import type { Meta, StoryObj } from '@storybook/react';
import { Spinner } from './spinner';

const meta: Meta<typeof Spinner> = {
  title: 'Primitives/Spinner',
  component: Spinner,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
  },
};
export default meta;
type Story = StoryObj<typeof Spinner>;

export const Default: Story = {
  args: { size: 'md' },
};

export const AllSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
      <div style={{ textAlign: 'center' }}>
        <Spinner size="sm" />
        <br />
        <small style={{ color: 'var(--lui-fg-muted)', marginTop: 8, display: 'block' }}>sm</small>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Spinner size="md" />
        <br />
        <small style={{ color: 'var(--lui-fg-muted)', marginTop: 8, display: 'block' }}>md</small>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Spinner size="lg" />
        <br />
        <small style={{ color: 'var(--lui-fg-muted)', marginTop: 8, display: 'block' }}>lg</small>
      </div>
    </div>
  ),
};
