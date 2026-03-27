import type { Meta, StoryObj } from '@storybook/react';
import { Input } from './input';
import { Label } from '../label/label';

const meta: Meta<typeof Input> = {
  title: 'Primitives/Input',
  component: Input,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {
  args: { placeholder: 'Search candidates...', style: { maxWidth: 320 } },
};

export const WithLabel: Story = {
  render: () => (
    <div style={{ maxWidth: 320, display: 'flex', flexDirection: 'column', gap: 6 }}>
      <Label htmlFor="email">Email</Label>
      <Input id="email" type="email" placeholder="jan@example.com" />
    </div>
  ),
};

export const Disabled: Story = {
  args: { disabled: true, value: 'Disabled input', style: { maxWidth: 320 } },
};

export const Error: Story = {
  render: () => (
    <div style={{ maxWidth: 320, display: 'flex', flexDirection: 'column', gap: 6 }}>
      <Label htmlFor="err">Email</Label>
      <Input id="err" aria-invalid="true" defaultValue="invalid-email" />
      <span style={{ fontSize: 'var(--lui-text-xs)', color: 'var(--lui-color-error-dark)' }}>
        Please enter a valid email address
      </span>
    </div>
  ),
};

export const Types: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 320 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <Label>Text</Label>
        <Input type="text" placeholder="Jan Kowalski" />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <Label>Email</Label>
        <Input type="email" placeholder="jan@example.com" />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <Label>Password</Label>
        <Input type="password" placeholder="********" />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <Label>Search</Label>
        <Input type="search" placeholder="Search..." />
      </div>
    </div>
  ),
};
