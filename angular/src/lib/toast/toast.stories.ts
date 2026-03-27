import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { LuiToastImports, toast } from './toast.component';
import { LuiButtonDirective } from '../button/button.component';

const meta: Meta = {
  title: 'Composites/Toast',
  decorators: [moduleMetadata({ imports: [...LuiToastImports, LuiButtonDirective] })],
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj;

export const AllVariants: Story = {
  render: () => ({
    template: `
      <brn-sonner-toaster />
      <div style="display: flex; gap: 12px; flex-wrap: wrap;">
        <button lui-button (click)="showDefault()">Default</button>
        <button lui-button variant="outline" (click)="showSuccess()">Success</button>
        <button lui-button variant="outline" (click)="showError()">Error</button>
        <button lui-button variant="outline" (click)="showWarning()">Warning</button>
        <button lui-button variant="outline" (click)="showInfo()">Info</button>
      </div>
    `,
    props: {
      showDefault: () => toast('Candidate added to pipeline'),
      showSuccess: () => toast.success('Candidate moved to "Offer" stage'),
      showError: () => toast.error('Failed to send email'),
      showWarning: () => toast.warning('12 candidates are waiting for a response'),
      showInfo: () => toast.info('New system version available'),
    },
  }),
};
