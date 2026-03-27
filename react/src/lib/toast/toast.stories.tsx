import type { Meta, StoryObj } from '@storybook/react';
import { Toaster, toast } from './toast';
import { Button } from '../button';

const meta: Meta = {
  title: 'Interactive/Toast',
  decorators: [
    (Story) => (
      <>
        <Story />
        <Toaster />
      </>
    ),
  ],
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj;

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
      <Button onClick={() => toast('Candidate added to pipeline')}>
        Default
      </Button>
      <Button
        variant="outline"
        onClick={() => toast.success('Candidate moved to "Offer" stage')}
      >
        Success
      </Button>
      <Button
        variant="outline"
        onClick={() => toast.error('Failed to send email')}
      >
        Error
      </Button>
      <Button
        variant="outline"
        onClick={() => toast.warning('12 candidates are waiting for a response')}
      >
        Warning
      </Button>
      <Button
        variant="outline"
        onClick={() => toast.info('New system version available')}
      >
        Info
      </Button>
    </div>
  ),
};
