import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { LuiSheetImports } from './sheet.component';
import { LuiButtonDirective } from '../button/button.component';
import { LuiInputDirective } from '../input/input.component';
import { LuiLabelDirective } from '../label/label.component';

const meta: Meta = {
  title: 'Composites/Sheet',
  decorators: [moduleMetadata({ imports: [...LuiSheetImports, LuiButtonDirective, LuiInputDirective, LuiLabelDirective] })],
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj;

export const Right: Story = {
  render: () => ({
    template: `
      <brn-sheet side="right">
        <button lui-button brnSheetTrigger>Candidate Detail</button>
        <ng-template brnSheetOverlay />
        <ng-template brnSheetContent>
          <div class="lui-sheet-content">
            <div class="lui-sheet-header">
              <h2 brnSheetTitle>Anna Kowalczyk</h2>
              <p brnSheetDescription>Senior Frontend Developer - Interview stage</p>
            </div>
            <div class="lui-sheet-body">
              <div style="display: flex; flex-direction: column; gap: 4px;">
                <label lui-label>Email</label>
                <input lui-input value="anna@example.com" readonly />
              </div>
              <div style="display: flex; flex-direction: column; gap: 4px;">
                <label lui-label>Phone</label>
                <input lui-input value="+48 123 456 789" readonly />
              </div>
              <div style="display: flex; flex-direction: column; gap: 4px;">
                <label lui-label>Notes</label>
                <p style="font-size: var(--lui-text-sm); color: var(--lui-fg-secondary);">Strong technical skills, good communication.</p>
              </div>
            </div>
            <div class="lui-sheet-footer">
              <button lui-button variant="outline" brnSheetClose>Close</button>
              <button lui-button>Move to Offer</button>
            </div>
          </div>
        </ng-template>
      </brn-sheet>
    `,
  }),
};
