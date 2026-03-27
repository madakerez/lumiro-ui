import type { Meta, StoryObj } from '@storybook/angular';
import { LuiSpinnerComponent } from './spinner.component';

const meta: Meta<LuiSpinnerComponent> = {
  title: 'Primitives/Spinner',
  component: LuiSpinnerComponent,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
  },
};
export default meta;

type Story = StoryObj<LuiSpinnerComponent>;

export const Default: Story = { args: { size: 'md' } };

export const AllSizes: Story = {
  render: () => ({
    template: `
      <div style="display: flex; align-items: center; gap: 24px;">
        <div style="text-align: center;">
          <lui-spinner size="sm" /><br>
          <small style="color: var(--lui-fg-muted); margin-top: 8px; display: block;">sm</small>
        </div>
        <div style="text-align: center;">
          <lui-spinner size="md" /><br>
          <small style="color: var(--lui-fg-muted); margin-top: 8px; display: block;">md</small>
        </div>
        <div style="text-align: center;">
          <lui-spinner size="lg" /><br>
          <small style="color: var(--lui-fg-muted); margin-top: 8px; display: block;">lg</small>
        </div>
      </div>
    `,
  }),
};
