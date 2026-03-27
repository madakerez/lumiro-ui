import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { LuiInputDirective } from './input.component';
import { LuiLabelDirective } from '../label/label.component';

const meta: Meta = {
  title: 'Primitives/Input',
  decorators: [
    moduleMetadata({ imports: [LuiInputDirective, LuiLabelDirective] }),
  ],
  tags: ['autodocs'],
};
export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => ({
    template: `<input lui-input placeholder="Search candidates..." style="max-width: 320px;" />`,
  }),
};

export const WithLabel: Story = {
  render: () => ({
    template: `
      <div style="max-width: 320px; display: flex; flex-direction: column; gap: 6px;">
        <label lui-label for="email">Email</label>
        <input lui-input id="email" type="email" placeholder="jan@example.com" />
      </div>
    `,
  }),
};

export const Disabled: Story = {
  render: () => ({
    template: `<input lui-input disabled value="Disabled input" style="max-width: 320px;" />`,
  }),
};

export const Error: Story = {
  render: () => ({
    template: `
      <div style="max-width: 320px; display: flex; flex-direction: column; gap: 6px;">
        <label lui-label for="err">Email</label>
        <input lui-input id="err" aria-invalid="true" value="invalid-email" />
        <span style="font-size: var(--lui-text-xs); color: var(--lui-color-error-dark);">Enter a valid email address</span>
      </div>
    `,
  }),
};

export const Types: Story = {
  render: () => ({
    template: `
      <div style="display: flex; flex-direction: column; gap: 16px; max-width: 320px;">
        <div style="display: flex; flex-direction: column; gap: 4px;">
          <label lui-label>Text</label>
          <input lui-input type="text" placeholder="Jan Kowalski" />
        </div>
        <div style="display: flex; flex-direction: column; gap: 4px;">
          <label lui-label>Email</label>
          <input lui-input type="email" placeholder="jan@example.com" />
        </div>
        <div style="display: flex; flex-direction: column; gap: 4px;">
          <label lui-label>Password</label>
          <input lui-input type="password" placeholder="********" />
        </div>
        <div style="display: flex; flex-direction: column; gap: 4px;">
          <label lui-label>Search</label>
          <input lui-input type="search" placeholder="Search..." />
        </div>
      </div>
    `,
  }),
};
