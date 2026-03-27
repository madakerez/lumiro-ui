import type { Meta, StoryObj } from '@storybook/react';
import { Progress } from './progress';

const meta: Meta<typeof Progress> = {
  title: 'Composites/Progress',
  component: Progress,
  tags: ['autodocs'],
  argTypes: {
    value: { control: { type: 'range', min: 0, max: 100 } },
  },
};
export default meta;
type Story = StoryObj<typeof Progress>;

export const Default: Story = {
  args: { value: 60, style: { maxWidth: 400 } },
};

export const Indeterminate: Story = {
  args: { indeterminate: true, style: { maxWidth: 400 } },
};

export const PipelineProgress: Story = {
  render: () => (
    <div style={{ maxWidth: 400, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 'var(--lui-text-sm)' }}>
          <span>Applied</span>
          <span style={{ color: 'var(--lui-fg-muted)' }}>100%</span>
        </div>
        <Progress value={100} />
      </div>
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 'var(--lui-text-sm)' }}>
          <span>Screening</span>
          <span style={{ color: 'var(--lui-fg-muted)' }}>72%</span>
        </div>
        <Progress value={72} />
      </div>
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 'var(--lui-text-sm)' }}>
          <span>Interview</span>
          <span style={{ color: 'var(--lui-fg-muted)' }}>35%</span>
        </div>
        <Progress value={35} />
      </div>
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 'var(--lui-text-sm)' }}>
          <span>Offer</span>
          <span style={{ color: 'var(--lui-fg-muted)' }}>12%</span>
        </div>
        <Progress value={12} />
      </div>
    </div>
  ),
};
