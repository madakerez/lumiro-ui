import type { Meta, StoryObj } from '@storybook/react';
import { FileUpload } from './file-upload';

const meta: Meta<typeof FileUpload> = {
  title: 'Form/FileUpload',
  component: FileUpload,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof FileUpload>;

export const Default: Story = {
  render: () => (
    <div style={{ maxWidth: '400px' }}>
      <FileUpload />
    </div>
  ),
};

export const MultiFile: Story = {
  render: () => (
    <div style={{ maxWidth: '400px' }}>
      <FileUpload multiple accept=".pdf,.doc,.docx,.txt" />
    </div>
  ),
};

export const SmallLimit: Story = {
  render: () => (
    <div style={{ maxWidth: '400px' }}>
      <FileUpload maxSizeBytes={1048576} />
    </div>
  ),
};
