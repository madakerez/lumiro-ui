import type { Meta, StoryObj } from '@storybook/react';
import { Switch } from './switch';
import { Label } from '../label/label';

const meta: Meta<typeof Switch> = {
  title: 'Primitives/Switch',
  component: Switch,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof Switch>;

export const Default: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <Switch id="notif" />
      <Label htmlFor="notif">Email notifications</Label>
    </div>
  ),
};

export const Checked: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <Switch defaultChecked />
      <Label>Auto-advance pipeline</Label>
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <Switch disabled />
        <Label>Disabled off</Label>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <Switch defaultChecked disabled />
        <Label>Disabled on</Label>
      </div>
    </div>
  ),
};

export const SettingsGroup: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 400 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontWeight: 'var(--lui-weight-medium)' as string }}>Email notifications</div>
          <div style={{ fontSize: 'var(--lui-text-xs)', color: 'var(--lui-fg-muted)' }}>
            Get notified about new applications
          </div>
        </div>
        <Switch defaultChecked />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontWeight: 'var(--lui-weight-medium)' as string }}>Auto-reject</div>
          <div style={{ fontSize: 'var(--lui-text-xs)', color: 'var(--lui-fg-muted)' }}>
            Automatically reject unqualified candidates
          </div>
        </div>
        <Switch />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontWeight: 'var(--lui-weight-medium)' as string }}>Dark mode</div>
          <div style={{ fontSize: 'var(--lui-text-xs)', color: 'var(--lui-fg-muted)' }}>
            Switch to dark theme
          </div>
        </div>
        <Switch />
      </div>
    </div>
  ),
};
