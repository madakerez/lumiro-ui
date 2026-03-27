import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { LucideAngularModule, Upload, X, File } from 'lucide-angular';
import { LuiFileUploadComponent } from './file-upload.component';

const meta: Meta<LuiFileUploadComponent> = {
  title: 'Forms/FileUpload',
  component: LuiFileUploadComponent,
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [LucideAngularModule.pick({ Upload, X, File })],
    }),
  ],
};
export default meta;
type Story = StoryObj<LuiFileUploadComponent>;

export const Default: Story = {
  render: () => ({
    template: `<lui-file-upload style="max-width: 400px;" />`,
  }),
};

export const MultiFile: Story = {
  render: () => ({
    template: `<lui-file-upload [multiple]="true" accept=".pdf,.doc,.docx,.txt" style="max-width: 400px;" />`,
  }),
};

export const SmallLimit: Story = {
  render: () => ({
    template: `<lui-file-upload [maxSizeBytes]="1048576" style="max-width: 400px;" />`,
  }),
};
