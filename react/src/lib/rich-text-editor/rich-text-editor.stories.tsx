import type { Meta, StoryObj } from '@storybook/react';
import { RichTextEditor } from './rich-text-editor';
import { Label } from '../label';

const meta: Meta<typeof RichTextEditor> = {
  title: 'Form/RichTextEditor',
  component: RichTextEditor,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof RichTextEditor>;

export const JobDescription: Story = {
  render: () => (
    <div
      style={{
        maxWidth: '640px',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
      }}
    >
      <Label>Job description</Label>
      <RichTextEditor
        toolbar="job-description"
        placeholder="Describe the position, requirements, and benefits..."
      />
    </div>
  ),
};

export const Notes: Story = {
  render: () => (
    <div
      style={{
        maxWidth: '640px',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
      }}
    >
      <Label>Interview notes</Label>
      <RichTextEditor
        toolbar="notes"
        placeholder="Add interview notes..."
      />
    </div>
  ),
};

export const Minimal: Story = {
  render: () => (
    <div
      style={{
        maxWidth: '640px',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
      }}
    >
      <Label>Comment</Label>
      <RichTextEditor toolbar="minimal" placeholder="Add a comment..." />
    </div>
  ),
};

export const FullToolbar: Story = {
  render: () => (
    <div
      style={{
        maxWidth: '640px',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
      }}
    >
      <Label>Email template</Label>
      <RichTextEditor toolbar="full" placeholder="Email body..." />
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div
      style={{
        maxWidth: '640px',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
      }}
    >
      <Label>Locked editor</Label>
      <RichTextEditor
        toolbar="notes"
        value="<p>This content is read-only.</p>"
        disabled
      />
    </div>
  ),
};
