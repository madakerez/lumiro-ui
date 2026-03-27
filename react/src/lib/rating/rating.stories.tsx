import type { Meta, StoryObj } from '@storybook/react';
import { Rating } from './rating';
import { Label } from '../label/label';

const meta: Meta<typeof Rating> = {
  title: 'Form/Rating',
  component: Rating,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    value: { control: { type: 'range', min: 0, max: 5 } },
    readonly: { control: 'boolean' },
  },
};
export default meta;
type Story = StoryObj<typeof Rating>;

export const Default: Story = {
  args: {},
};

export const WithValue: Story = {
  args: { value: 3 },
};

export const ReadOnly: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <Rating value={4} readonly />
      <span style={{ fontSize: 'var(--lui-text-sm)', color: 'var(--lui-fg-muted)' }}>4/5</span>
    </div>
  ),
};

export const AllSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <Rating value={3} size="sm" />
        <span style={{ fontSize: 'var(--lui-text-xs)', color: 'var(--lui-fg-muted)' }}>sm</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <Rating value={3} size="md" />
        <span style={{ fontSize: 'var(--lui-text-xs)', color: 'var(--lui-fg-muted)' }}>md</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <Rating value={3} size="lg" />
        <span style={{ fontSize: 'var(--lui-text-xs)', color: 'var(--lui-fg-muted)' }}>lg</span>
      </div>
    </div>
  ),
};

export const Scorecard: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 400 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Label>Technical skills</Label>
        <Rating value={4} size="sm" readonly />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Label>Communication</Label>
        <Rating value={3} size="sm" readonly />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Label>Culture fit</Label>
        <Rating value={5} size="sm" readonly />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Label>Problem solving</Label>
        <Rating size="sm" />
      </div>
    </div>
  ),
};
