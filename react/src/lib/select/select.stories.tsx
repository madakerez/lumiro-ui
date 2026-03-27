import type { Meta, StoryObj } from '@storybook/react';
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
  SelectGroup,
  SelectLabel,
} from './select';
import { Label } from '../label';

const meta: Meta = {
  title: 'Form/Select',
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <div style={{ maxWidth: '280px' }}>
      <Select>
        <SelectTrigger>
          <SelectValue placeholder="Select stage..." />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="applied">Applied</SelectItem>
          <SelectItem value="screening">Screening</SelectItem>
          <SelectItem value="interview">Interview</SelectItem>
          <SelectItem value="offer">Offer</SelectItem>
          <SelectItem value="hired">Hired</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
};

export const WithLabel: Story = {
  render: () => (
    <div
      style={{
        maxWidth: '280px',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
      }}
    >
      <Label>Pipeline stage</Label>
      <Select>
        <SelectTrigger>
          <SelectValue placeholder="Select stage..." />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="applied">Applied</SelectItem>
          <SelectItem value="screening">Screening</SelectItem>
          <SelectItem value="interview">Interview</SelectItem>
          <SelectItem value="offer">Offer</SelectItem>
          <SelectItem value="hired">Hired</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
};

export const WithGroups: Story = {
  render: () => (
    <div style={{ maxWidth: '280px' }}>
      <Select>
        <SelectTrigger>
          <SelectValue placeholder="Assign to..." />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Recruiters</SelectLabel>
            <SelectItem value="anna">Anna Kowalczyk</SelectItem>
            <SelectItem value="jan">Jan Nowak</SelectItem>
          </SelectGroup>
          <SelectGroup>
            <SelectLabel>Hiring Managers</SelectLabel>
            <SelectItem value="marta">Marta Wisniewska</SelectItem>
            <SelectItem value="piotr">Piotr Zielinski</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  ),
};
