import type { Meta, StoryObj } from '@storybook/react';
import { Label } from './label';

const meta: Meta<typeof Label> = {
  title: 'Primitives/Label',
  component: Label,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof Label>;

export const Default: Story = {
  args: { children: 'Email address' },
};

export const Required: Story = {
  render: () => (
    <Label>
      Email address{' '}
      <span style={{ color: 'var(--lui-color-error-dark)' }}>*</span>
    </Label>
  ),
};
