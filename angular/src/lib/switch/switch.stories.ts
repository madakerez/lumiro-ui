import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { LuiSwitchComponent } from './switch.component';
import { LuiLabelDirective } from '../label/label.component';

const meta: Meta<LuiSwitchComponent> = {
  title: 'Primitives/Switch',
  component: LuiSwitchComponent,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [LuiLabelDirective] })],
};
export default meta;
type Story = StoryObj<LuiSwitchComponent>;

export const Default: Story = {
  render: () => ({
    template: `
      <div style="display: flex; align-items: center; gap: 10px;">
        <lui-switch />
        <label lui-label>Email notifications</label>
      </div>
    `,
  }),
};

export const Checked: Story = {
  render: () => ({
    template: `
      <div style="display: flex; align-items: center; gap: 10px;">
        <lui-switch [checked]="true" />
        <label lui-label>Auto-advance pipeline</label>
      </div>
    `,
  }),
};

export const Disabled: Story = {
  render: () => ({
    template: `
      <div style="display: flex; flex-direction: column; gap: 12px;">
        <div style="display: flex; align-items: center; gap: 10px;">
          <lui-switch [disabled]="true" />
          <label lui-label>Disabled off</label>
        </div>
        <div style="display: flex; align-items: center; gap: 10px;">
          <lui-switch [checked]="true" [disabled]="true" />
          <label lui-label>Disabled on</label>
        </div>
      </div>
    `,
  }),
};

export const SettingsGroup: Story = {
  render: () => ({
    template: `
      <div style="display: flex; flex-direction: column; gap: 16px; max-width: 400px;">
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <div>
            <div style="font-weight: var(--lui-weight-medium);">Email notifications</div>
            <div style="font-size: var(--lui-text-xs); color: var(--lui-fg-muted);">Get notified about new applications</div>
          </div>
          <lui-switch [checked]="true" />
        </div>
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <div>
            <div style="font-weight: var(--lui-weight-medium);">Auto-reject</div>
            <div style="font-size: var(--lui-text-xs); color: var(--lui-fg-muted);">Automatically reject unqualified candidates</div>
          </div>
          <lui-switch />
        </div>
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <div>
            <div style="font-weight: var(--lui-weight-medium);">Dark mode</div>
            <div style="font-size: var(--lui-text-xs); color: var(--lui-fg-muted);">Switch to dark theme</div>
          </div>
          <lui-switch />
        </div>
      </div>
    `,
  }),
};
