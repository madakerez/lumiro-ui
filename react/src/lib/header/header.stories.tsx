import type { Meta, StoryObj } from '@storybook/react';
import { Header } from './header';
import { Button } from '../button';
import { Search, Bell, User } from 'lucide-react';

const meta: Meta<typeof Header> = {
  title: 'Layout/Header',
  component: Header,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof Header>;

export const Default: Story = {
  render: () => (
    <Header
      search={
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            color: 'var(--lui-fg-muted)',
            fontSize: '14px',
          }}
        >
          <Search size={16} />
          Search candidates, job postings...
        </div>
      }
      actions={
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Button variant="ghost" size="sm">
            <Bell size={18} />
          </Button>
          <Button variant="ghost" size="sm">
            <User size={18} />
          </Button>
        </div>
      }
    />
  ),
  decorators: [
    (Story) => (
      <div
        style={{
          border: '1px solid var(--lui-border)',
          background: 'var(--lui-bg-card)',
        }}
      >
        <Story />
      </div>
    ),
  ],
};
