import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { LuiAlertDialogImports } from './alert-dialog.component';
import { LuiButtonDirective } from '../button/button.component';

const meta: Meta = {
  title: 'Composites/AlertDialog',
  decorators: [moduleMetadata({ imports: [...LuiAlertDialogImports, LuiButtonDirective] })],
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj;

export const DeleteConfirmation: Story = {
  render: () => ({
    template: `
      <brn-alert-dialog>
        <button lui-button variant="destructive" brnAlertDialogTrigger>Delete candidate</button>
        <ng-template brnAlertDialogOverlay />
        <ng-template brnAlertDialogContent>
          <div class="lui-dialog-content">
            <div class="lui-dialog-header">
              <h2 brnAlertDialogTitle>Delete candidate?</h2>
              <p brnAlertDialogDescription>
                This action is irreversible. All candidate data, notes, and files will be permanently deleted.
              </p>
            </div>
            <div class="lui-dialog-footer">
              <button lui-button variant="outline" brnAlertDialogClose>Cancel</button>
              <button lui-button variant="destructive" brnAlertDialogClose>Delete</button>
            </div>
          </div>
        </ng-template>
      </brn-alert-dialog>
    `,
  }),
};
