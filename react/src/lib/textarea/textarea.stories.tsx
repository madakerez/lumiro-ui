import type { Meta, StoryObj } from '@storybook/react';
import { Textarea } from './textarea';
import { Label } from '../label/label';

const meta: Meta<typeof Textarea> = {
  title: 'Primitives/Textarea',
  component: Textarea,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof Textarea>;

export const Default: Story = {
  args: {
    placeholder: 'Add a note about the candidate...',
    style: { maxWidth: 400 },
  },
};

export const WithLabel: Story = {
  render: () => (
    <div style={{ maxWidth: 400, display: 'flex', flexDirection: 'column', gap: 6 }}>
      <Label htmlFor="notes">Notes</Label>
      <Textarea id="notes" placeholder="Post-interview feedback..." />
    </div>
  ),
};

export const Disabled: Story = {
  args: {
    disabled: true,
    defaultValue: 'Readonly content',
    style: { maxWidth: 400 },
  },
};
