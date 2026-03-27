import type { Meta, StoryObj } from '@storybook/react';
import { Checkbox } from './checkbox';
import { Label } from '../label/label';

const meta: Meta<typeof Checkbox> = {
  title: 'Primitives/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof Checkbox>;

export const Default: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <Checkbox id="terms" />
      <Label htmlFor="terms" style={{ cursor: 'pointer' }}>Agree to terms</Label>
    </div>
  ),
};

export const Checked: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <Checkbox defaultChecked />
      <Label>Checked</Label>
    </div>
  ),
};

export const Indeterminate: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <Checkbox checked="indeterminate" />
      <Label>Select all candidates</Label>
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <Checkbox disabled />
        <Label>Disabled unchecked</Label>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <Checkbox defaultChecked disabled />
        <Label>Disabled checked</Label>
      </div>
    </div>
  ),
};

export const Group: Story = {
  render: () => (
    <fieldset style={{ border: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
      <legend style={{ fontWeight: 'var(--lui-weight-semibold)' as string, marginBottom: 8 }}>
        Pipeline stages to include
      </legend>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <Checkbox defaultChecked />
        <Label>Applied</Label>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <Checkbox defaultChecked />
        <Label>Screening</Label>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <Checkbox />
        <Label>Interview</Label>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <Checkbox />
        <Label>Offer</Label>
      </div>
    </fieldset>
  ),
};
