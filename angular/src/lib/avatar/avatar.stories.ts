import type { Meta, StoryObj } from '@storybook/angular';
import { LuiAvatarComponent } from './avatar.component';

const meta: Meta<LuiAvatarComponent> = {
  title: 'Primitives/Avatar',
  component: LuiAvatarComponent,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['xs', 'sm', 'md', 'lg', 'xl'] },
  },
};
export default meta;
type Story = StoryObj<LuiAvatarComponent>;

export const WithInitials: Story = {
  args: { fallback: 'Anna Kowalczyk', size: 'md' },
};

export const AllSizes: Story = {
  render: () => ({
    template: `
      <div style="display: flex; align-items: center; gap: 12px;">
        <lui-avatar fallback="Jan Nowak" size="xs" />
        <lui-avatar fallback="Jan Nowak" size="sm" />
        <lui-avatar fallback="Jan Nowak" size="md" />
        <lui-avatar fallback="Jan Nowak" size="lg" />
        <lui-avatar fallback="Jan Nowak" size="xl" />
      </div>
    `,
  }),
};

export const Group: Story = {
  render: () => ({
    template: `
      <div style="display: flex;">
        <lui-avatar fallback="Anna K" size="md" style="border: 2px solid var(--lui-bg-card); margin-right: -8px; position: relative; z-index: 3;" />
        <lui-avatar fallback="Jan N" size="md" style="border: 2px solid var(--lui-bg-card); margin-right: -8px; position: relative; z-index: 2;" />
        <lui-avatar fallback="Marta W" size="md" style="border: 2px solid var(--lui-bg-card); position: relative; z-index: 1;" />
      </div>
    `,
  }),
};

export const BrokenImage: Story = {
  args: { src: 'https://broken-link.com/404.jpg', fallback: 'Jan Nowak', size: 'lg' },
};
