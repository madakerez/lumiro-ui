import type { Meta, StoryObj } from '@storybook/angular';
import { LuiBadgeComponent } from './badge.component';

const meta: Meta<LuiBadgeComponent> = {
  title: 'Primitives/Badge',
  component: LuiBadgeComponent,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'secondary', 'destructive', 'outline', 'success', 'warning'],
    },
  },
};
export default meta;

type Story = StoryObj<LuiBadgeComponent>;

export const Default: Story = {
  args: { variant: 'default' },
  render: args => ({
    props: args,
    template: `<lui-badge [variant]="variant">New</lui-badge>`,
  }),
};

export const Success: Story = {
  args: { variant: 'success' },
  render: args => ({
    props: args,
    template: `<lui-badge [variant]="variant">Hired</lui-badge>`,
  }),
};

export const Destructive: Story = {
  args: { variant: 'destructive' },
  render: args => ({
    props: args,
    template: `<lui-badge [variant]="variant">Rejected</lui-badge>`,
  }),
};

export const Warning: Story = {
  args: { variant: 'warning' },
  render: args => ({
    props: args,
    template: `<lui-badge [variant]="variant">In progress</lui-badge>`,
  }),
};

export const Outline: Story = {
  args: { variant: 'outline' },
  render: args => ({
    props: args,
    template: `<lui-badge [variant]="variant">Remote</lui-badge>`,
  }),
};

export const AllVariants: Story = {
  render: () => ({
    template: `
      <div style="display: flex; gap: 8px; flex-wrap: wrap;">
        <lui-badge variant="default">Default</lui-badge>
        <lui-badge variant="secondary">Secondary</lui-badge>
        <lui-badge variant="destructive">Destructive</lui-badge>
        <lui-badge variant="outline">Outline</lui-badge>
        <lui-badge variant="success">Success</lui-badge>
        <lui-badge variant="warning">Warning</lui-badge>
      </div>
    `,
  }),
};
