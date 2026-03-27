import type { Meta, StoryObj } from '@storybook/angular';
import { LuiSkeletonComponent } from './skeleton.component';

const meta: Meta<LuiSkeletonComponent> = {
  title: 'Primitives/Skeleton',
  component: LuiSkeletonComponent,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<LuiSkeletonComponent>;

export const Default: Story = {
  args: { width: '300px', height: '20px' },
};

export const TextLines: Story = {
  render: () => ({
    template: `
      <div style="display: flex; flex-direction: column; gap: 8px; max-width: 400px;">
        <lui-skeleton variant="text" width="80%" />
        <lui-skeleton variant="text" width="100%" />
        <lui-skeleton variant="text" width="60%" />
      </div>
    `,
  }),
};

export const CandidateCard: Story = {
  render: () => ({
    template: `
      <div style="max-width: 340px; padding: 24px; border: 1px solid var(--lui-border); border-radius: var(--lui-radius-lg);">
        <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 16px;">
          <lui-skeleton variant="circular" width="40px" height="40px" />
          <div style="flex: 1; display: flex; flex-direction: column; gap: 6px;">
            <lui-skeleton variant="text" width="60%" />
            <lui-skeleton variant="text" width="40%" />
          </div>
        </div>
        <lui-skeleton variant="rectangular" width="100%" height="4px" style="margin-bottom: 12px;" />
        <div style="display: flex; gap: 6px;">
          <lui-skeleton variant="rectangular" width="60px" height="22px" />
          <lui-skeleton variant="rectangular" width="70px" height="22px" />
          <lui-skeleton variant="rectangular" width="50px" height="22px" />
        </div>
      </div>
    `,
  }),
};
