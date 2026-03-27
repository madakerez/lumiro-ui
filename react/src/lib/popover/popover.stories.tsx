import type { Meta, StoryObj } from '@storybook/react';
import { Popover, PopoverTrigger, PopoverContent } from './popover';
import { Button } from '../button';

const meta: Meta = {
  title: 'Interactive/Popover',
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <div style={{ padding: '100px', textAlign: 'center' }}>
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline">Filter options</Button>
        </PopoverTrigger>
        <PopoverContent>
          <div style={{ padding: '12px' }}>
            <div
              style={{
                fontWeight: 600,
                marginBottom: '8px',
              }}
            >
              Filter by status
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
                fontSize: '14px',
              }}
            >
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  cursor: 'pointer',
                }}
              >
                <input type="checkbox" defaultChecked /> Applied
              </label>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  cursor: 'pointer',
                }}
              >
                <input type="checkbox" defaultChecked /> Interview
              </label>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  cursor: 'pointer',
                }}
              >
                <input type="checkbox" /> Rejected
              </label>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  ),
};
