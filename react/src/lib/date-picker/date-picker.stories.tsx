import type { Meta, StoryObj } from '@storybook/react';
import { DatePicker } from './date-picker';
import { Label } from '../label';

const meta: Meta<typeof DatePicker> = {
  title: 'Form/DatePicker',
  component: DatePicker,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof DatePicker>;

export const Default: Story = {
  render: () => (
    <div
      style={{
        maxWidth: '280px',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
      }}
    >
      <Label>Interview date</Label>
      <DatePicker />
    </div>
  ),
};

export const WithMinMax: Story = {
  render: () => (
    <div
      style={{
        maxWidth: '280px',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
      }}
    >
      <Label>Start date</Label>
      <DatePicker min="2026-01-01" max="2026-12-31" />
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div
      style={{
        maxWidth: '280px',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
      }}
    >
      <Label>Date (locked)</Label>
      <DatePicker value="2026-03-27" disabled />
    </div>
  ),
};
