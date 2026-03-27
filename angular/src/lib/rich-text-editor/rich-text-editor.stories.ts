import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { LucideAngularModule, Bold, Italic, Underline, Strikethrough, List, ListOrdered, Link, Quote, AlignLeft, AlignCenter, AlignRight, Undo, Redo, Image, Code, Heading1, Heading2, Minus } from 'lucide-angular';
import { LuiRichTextEditorComponent } from './rich-text-editor.component';
import { LuiLabelDirective } from '../label/label.component';

const meta: Meta<LuiRichTextEditorComponent> = {
  title: 'Forms/RichTextEditor',
  component: LuiRichTextEditorComponent,
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [
        LuiLabelDirective,
        LucideAngularModule.pick({ Bold, Italic, Underline, Strikethrough, List, ListOrdered, Link, Quote, AlignLeft, AlignCenter, AlignRight, Undo, Redo, Image, Code, Heading1, Heading2, Minus }),
      ],
    }),
  ],
};
export default meta;
type Story = StoryObj<LuiRichTextEditorComponent>;

export const JobDescription: Story = {
  render: () => ({
    template: `
      <div style="max-width: 640px; display: flex; flex-direction: column; gap: 6px;">
        <label lui-label>Job description</label>
        <lui-rich-text-editor toolbar="job-description" placeholder="Describe the position, requirements, and benefits offered..." />
      </div>
    `,
  }),
};

export const Notes: Story = {
  render: () => ({
    template: `
      <div style="max-width: 640px; display: flex; flex-direction: column; gap: 6px;">
        <label lui-label>Interview notes</label>
        <lui-rich-text-editor toolbar="notes" placeholder="Add notes from the interview..." />
      </div>
    `,
  }),
};

export const Minimal: Story = {
  render: () => ({
    template: `
      <div style="max-width: 640px; display: flex; flex-direction: column; gap: 6px;">
        <label lui-label>Comment</label>
        <lui-rich-text-editor toolbar="minimal" placeholder="Add a comment..." />
      </div>
    `,
  }),
};

export const FullToolbar: Story = {
  render: () => ({
    template: `
      <div style="max-width: 640px; display: flex; flex-direction: column; gap: 6px;">
        <label lui-label>Email template</label>
        <lui-rich-text-editor toolbar="full" placeholder="Email body..." />
      </div>
    `,
  }),
};
