import type { Meta, StoryObj } from '@storybook/react';
import { Skeleton } from './skeleton';

const meta: Meta<typeof Skeleton> = {
  title: 'Primitives/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof Skeleton>;

export const Default: Story = {
  args: { width: '300px', height: '20px' },
};

export const TextLines: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxWidth: 400 }}>
      <Skeleton variant="text" width="80%" />
      <Skeleton variant="text" width="100%" />
      <Skeleton variant="text" width="60%" />
    </div>
  ),
};

export const CandidateCard: Story = {
  render: () => (
    <div style={{ maxWidth: 340, padding: 24, border: '1px solid var(--lui-border)', borderRadius: 'var(--lui-radius-lg)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
        <Skeleton variant="circular" width="40px" height="40px" />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
          <Skeleton variant="text" width="60%" />
          <Skeleton variant="text" width="40%" />
        </div>
      </div>
      <Skeleton variant="rectangular" width="100%" height="4px" style={{ marginBottom: 12 }} />
      <div style={{ display: 'flex', gap: 6 }}>
        <Skeleton variant="rectangular" width="60px" height="22px" />
        <Skeleton variant="rectangular" width="70px" height="22px" />
        <Skeleton variant="rectangular" width="50px" height="22px" />
      </div>
    </div>
  ),
};
