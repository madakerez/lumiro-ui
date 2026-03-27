import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { LuiDialogImports } from './dialog.component';
import { LuiButtonDirective } from '../button/button.component';
import { LuiInputDirective } from '../input/input.component';
import { LuiLabelDirective } from '../label/label.component';

const meta: Meta = {
  title: 'Composites/Dialog',
  decorators: [
    moduleMetadata({
      imports: [...LuiDialogImports, LuiButtonDirective, LuiInputDirective, LuiLabelDirective],
    }),
  ],
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => ({
    template: `
      <brn-dialog>
        <button lui-button brnDialogTrigger>Add candidate</button>

        <ng-template brnDialogOverlay />
        <ng-template brnDialogContent>
          <div class="lui-dialog-content">
            <div class="lui-dialog-header">
              <h2 brnDialogTitle>Add candidate</h2>
              <p brnDialogDescription>Enter the new candidate's details into the system.</p>
            </div>
            <div class="lui-dialog-body">
              <div style="display: flex; flex-direction: column; gap: 4px;">
                <label lui-label>Full name</label>
                <input lui-input placeholder="Jan Kowalski" />
              </div>
              <div style="display: flex; flex-direction: column; gap: 4px;">
                <label lui-label>Email</label>
                <input lui-input type="email" placeholder="jan&#64;example.com" />
              </div>
            </div>
            <div class="lui-dialog-footer">
              <button lui-button variant="outline" brnDialogClose>Cancel</button>
              <button lui-button>Add</button>
            </div>
          </div>
        </ng-template>
      </brn-dialog>
    `,
  }),
};

export const Confirmation: Story = {
  render: () => ({
    template: `
      <brn-dialog>
        <button lui-button variant="destructive" brnDialogTrigger>Reject candidate</button>

        <ng-template brnDialogOverlay />
        <ng-template brnDialogContent>
          <div class="lui-dialog-content">
            <div class="lui-dialog-header">
              <h2 brnDialogTitle>Are you sure you want to reject?</h2>
              <p brnDialogDescription>
                This action will move the candidate to the "Rejected" stage. The candidate will receive an automatic email notification.
              </p>
            </div>
            <div class="lui-dialog-footer">
              <button lui-button variant="outline" brnDialogClose>Cancel</button>
              <button lui-button variant="destructive" brnDialogClose>Reject</button>
            </div>
          </div>
        </ng-template>
      </brn-dialog>
    `,
  }),
};
