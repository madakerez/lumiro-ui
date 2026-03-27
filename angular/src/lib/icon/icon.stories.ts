import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { LucideAngularModule, User, Mail, Search, Calendar, Star, CheckCircle, AlertTriangle, X } from 'lucide-angular';
import { LuiIconComponent } from './icon.component';

const meta: Meta<LuiIconComponent> = {
  title: 'Primitives/Icon',
  component: LuiIconComponent,
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [LucideAngularModule.pick({ User, Mail, Search, Calendar, Star, CheckCircle, AlertTriangle, X })],
    }),
  ],
  argTypes: {
    size: { control: 'select', options: ['xs', 'sm', 'md', 'lg'] },
  },
};
export default meta;

type Story = StoryObj<LuiIconComponent>;

export const Default: Story = {
  render: () => ({
    template: `<lui-icon [name]="User" size="md" />`,
    props: { User },
  }),
};

export const AllSizes: Story = {
  render: () => ({
    template: `
      <div style="display: flex; align-items: center; gap: 16px;">
        <div style="text-align: center;">
          <lui-icon [name]="User" size="xs" /><br>
          <small style="color: var(--lui-fg-muted);">xs</small>
        </div>
        <div style="text-align: center;">
          <lui-icon [name]="User" size="sm" /><br>
          <small style="color: var(--lui-fg-muted);">sm</small>
        </div>
        <div style="text-align: center;">
          <lui-icon [name]="User" size="md" /><br>
          <small style="color: var(--lui-fg-muted);">md</small>
        </div>
        <div style="text-align: center;">
          <lui-icon [name]="User" size="lg" /><br>
          <small style="color: var(--lui-fg-muted);">lg</small>
        </div>
      </div>
    `,
    props: { User },
  }),
};

export const CommonIcons: Story = {
  render: () => ({
    template: `
      <div style="display: flex; gap: 16px; flex-wrap: wrap;">
        <lui-icon [name]="User" />
        <lui-icon [name]="Mail" />
        <lui-icon [name]="Search" />
        <lui-icon [name]="Calendar" />
        <lui-icon [name]="Star" />
        <lui-icon [name]="CheckCircle" />
        <lui-icon [name]="AlertTriangle" />
        <lui-icon [name]="X" />
      </div>
    `,
    props: { User, Mail, Search, Calendar, Star, CheckCircle, AlertTriangle, X },
  }),
};

export const WithColor: Story = {
  render: () => ({
    template: `
      <div style="display: flex; gap: 16px;">
        <lui-icon [name]="CheckCircle" style="color: var(--lui-color-success-dark);" />
        <lui-icon [name]="AlertTriangle" style="color: var(--lui-color-warning-dark);" />
        <lui-icon [name]="X" style="color: var(--lui-color-error-dark);" />
        <lui-icon [name]="Star" style="color: var(--lui-color-primary);" />
      </div>
    `,
    props: { CheckCircle, AlertTriangle, X, Star },
  }),
};
