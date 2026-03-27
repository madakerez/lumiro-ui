import type { Meta, StoryObj } from '@storybook/react';
import { User, Mail, Search, Calendar, Star, CheckCircle, AlertTriangle, X } from 'lucide-react';
import { Icon } from './icon';

const meta: Meta<typeof Icon> = {
  title: 'Primitives/Icon',
  component: Icon,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['xs', 'sm', 'md', 'lg'] },
  },
};
export default meta;
type Story = StoryObj<typeof Icon>;

export const Default: Story = {
  args: { icon: User, size: 'md' },
};

export const AllSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <div style={{ textAlign: 'center' }}>
        <Icon icon={User} size="xs" />
        <br />
        <small style={{ color: 'var(--lui-fg-muted)' }}>xs</small>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Icon icon={User} size="sm" />
        <br />
        <small style={{ color: 'var(--lui-fg-muted)' }}>sm</small>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Icon icon={User} size="md" />
        <br />
        <small style={{ color: 'var(--lui-fg-muted)' }}>md</small>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Icon icon={User} size="lg" />
        <br />
        <small style={{ color: 'var(--lui-fg-muted)' }}>lg</small>
      </div>
    </div>
  ),
};

export const CommonIcons: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
      <Icon icon={User} />
      <Icon icon={Mail} />
      <Icon icon={Search} />
      <Icon icon={Calendar} />
      <Icon icon={Star} />
      <Icon icon={CheckCircle} />
      <Icon icon={AlertTriangle} />
      <Icon icon={X} />
    </div>
  ),
};

export const WithColor: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 16 }}>
      <Icon icon={CheckCircle} style={{ color: 'var(--lui-color-success-dark)' }} />
      <Icon icon={AlertTriangle} style={{ color: 'var(--lui-color-warning-dark)' }} />
      <Icon icon={X} style={{ color: 'var(--lui-color-error-dark)' }} />
      <Icon icon={Star} style={{ color: 'var(--lui-color-primary)' }} />
    </div>
  ),
};
