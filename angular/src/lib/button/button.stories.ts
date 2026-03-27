import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { LuiButtonDirective } from './button.component';

const meta: Meta = {
  title: 'Primitives/Button',
  decorators: [
    moduleMetadata({ imports: [LuiButtonDirective] }),
  ],
  tags: ['autodocs'],
};
export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => ({
    template: `<button lui-button>Add candidate</button>`,
  }),
};

export const AllVariants: Story = {
  render: () => ({
    template: `
      <div style="display: flex; gap: 12px; flex-wrap: wrap; align-items: center;">
        <button lui-button variant="primary">Primary</button>
        <button lui-button variant="secondary">Secondary</button>
        <button lui-button variant="outline">Outline</button>
        <button lui-button variant="ghost">Ghost</button>
        <button lui-button variant="destructive">Destructive</button>
        <button lui-button variant="link">Link</button>
      </div>
    `,
  }),
};

export const AllSizes: Story = {
  render: () => ({
    template: `
      <div style="display: flex; gap: 12px; align-items: center;">
        <button lui-button size="sm">Small</button>
        <button lui-button size="md">Medium</button>
        <button lui-button size="lg">Large</button>
      </div>
    `,
  }),
};

export const Disabled: Story = {
  render: () => ({
    template: `
      <div style="display: flex; gap: 12px;">
        <button lui-button disabled>Disabled</button>
        <button lui-button variant="outline" disabled>Disabled Outline</button>
      </div>
    `,
  }),
};

export const Loading: Story = {
  render: () => ({
    template: `<button lui-button [loading]="true">Saving...</button>`,
  }),
};

export const DestructiveActions: Story = {
  render: () => ({
    template: `
      <div style="display: flex; gap: 12px;">
        <button lui-button variant="destructive">Reject candidate</button>
        <button lui-button variant="outline">Cancel</button>
      </div>
    `,
  }),
};
