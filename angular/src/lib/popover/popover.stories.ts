import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { LuiPopoverImports } from './popover.component';
import { LuiButtonDirective } from '../button/button.component';

const meta: Meta = {
  title: 'Composites/Popover',
  decorators: [moduleMetadata({ imports: [...LuiPopoverImports, LuiButtonDirective] })],
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => ({
    template: `
      <div style="padding: 100px; text-align: center;">
        <brn-popover>
          <button lui-button variant="outline" brnPopoverTrigger>Filter options</button>
          <ng-template brnPopoverContent>
            <div class="lui-popover-content">
              <div style="font-weight: var(--lui-weight-semibold); margin-bottom: 8px;">Filter by status</div>
              <div style="display: flex; flex-direction: column; gap: 6px; font-size: var(--lui-text-sm);">
                <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;">
                  <input type="checkbox" checked /> Applied
                </label>
                <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;">
                  <input type="checkbox" checked /> Interview
                </label>
                <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;">
                  <input type="checkbox" /> Rejected
                </label>
              </div>
            </div>
          </ng-template>
        </brn-popover>
      </div>
    `,
  }),
};
