import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { LuiLabelDirective } from './label.component';

const meta: Meta = {
  title: 'Primitives/Label',
  decorators: [
    moduleMetadata({ imports: [LuiLabelDirective] }),
  ],
  tags: ['autodocs'],
};
export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => ({
    template: `<label lui-label>Email address</label>`,
  }),
};

export const Required: Story = {
  render: () => ({
    template: `<label lui-label>Email address <span style="color: var(--lui-color-error-dark);">*</span></label>`,
  }),
};
