import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { LuiMenuImports } from './menu.component';
import { LuiButtonDirective } from '../button/button.component';

const meta: Meta = {
  title: 'Composites/Menu',
  decorators: [moduleMetadata({ imports: [...LuiMenuImports, LuiButtonDirective] })],
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => ({
    template: `
      <div style="padding: 100px;">
        <button lui-button variant="outline" [cdkMenuTriggerFor]="menu">Candidate actions</button>
        <ng-template #menu>
          <div class="lui-menu" cdkMenu>
            <div class="lui-menu-label">Actions</div>
            <button class="lui-menu-item" cdkMenuItem>Send email</button>
            <button class="lui-menu-item" cdkMenuItem>Schedule interview</button>
            <button class="lui-menu-item" cdkMenuItem>Add note</button>
            <div class="lui-menu-separator"></div>
            <button class="lui-menu-item" cdkMenuItem>Move to stage...</button>
            <div class="lui-menu-separator"></div>
            <button class="lui-menu-item destructive" cdkMenuItem>Reject candidate</button>
          </div>
        </ng-template>
      </div>
    `,
  }),
};
