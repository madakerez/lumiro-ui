import type { Meta, StoryObj } from '@storybook/react';
import { Avatar } from './avatar';

const meta: Meta<typeof Avatar> = {
  title: 'Primitives/Avatar',
  component: Avatar,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['xs', 'sm', 'md', 'lg', 'xl'] },
  },
};
export default meta;
type Story = StoryObj<typeof Avatar>;

export const WithInitials: Story = {
  args: { fallback: 'Anna Kowalczyk', size: 'md' },
};

export const AllSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <Avatar fallback="Jan Nowak" size="xs" />
      <Avatar fallback="Jan Nowak" size="sm" />
      <Avatar fallback="Jan Nowak" size="md" />
      <Avatar fallback="Jan Nowak" size="lg" />
      <Avatar fallback="Jan Nowak" size="xl" />
    </div>
  ),
};

export const Group: Story = {
  render: () => (
    <div style={{ display: 'flex' }}>
      <Avatar
        fallback="Anna K"
        size="md"
        style={{ border: '2px solid var(--lui-bg-card)', marginRight: -8, position: 'relative', zIndex: 3 }}
      />
      <Avatar
        fallback="Jan N"
        size="md"
        style={{ border: '2px solid var(--lui-bg-card)', marginRight: -8, position: 'relative', zIndex: 2 }}
      />
      <Avatar
        fallback="Marta W"
        size="md"
        style={{ border: '2px solid var(--lui-bg-card)', position: 'relative', zIndex: 1 }}
      />
    </div>
  ),
};

export const BrokenImage: Story = {
  args: { src: 'https://broken-link.com/404.jpg', fallback: 'Jan Nowak', size: 'lg' },
};
