import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { LuiTextareaDirective } from './textarea.component';
import { LuiLabelDirective } from '../label/label.component';

const meta: Meta = {
  title: 'Primitives/Textarea',
  decorators: [moduleMetadata({ imports: [LuiTextareaDirective, LuiLabelDirective] })],
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => ({
    template: `<textarea lui-textarea placeholder="Add a note about the candidate..." style="max-width: 400px;"></textarea>`,
  }),
};

export const WithLabel: Story = {
  render: () => ({
    template: `
      <div style="max-width: 400px; display: flex; flex-direction: column; gap: 6px;">
        <label lui-label for="notes">Notes</label>
        <textarea lui-textarea id="notes" placeholder="Post-interview feedback..."></textarea>
      </div>
    `,
  }),
};

export const Disabled: Story = {
  render: () => ({
    template: `<textarea lui-textarea disabled style="max-width: 400px;">Readonly content</textarea>`,
  }),
};
