import type { Meta, StoryObj } from '@storybook/react';
import {
  Menu,
  MenuTrigger,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuLabel,
} from './menu';
import { Button } from '../button';

const meta: Meta = {
  title: 'Interactive/Menu',
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <div style={{ padding: '100px' }}>
      <Menu>
        <MenuTrigger asChild>
          <Button variant="outline">Candidate actions</Button>
        </MenuTrigger>
        <MenuContent>
          <MenuLabel>Actions</MenuLabel>
          <MenuItem>Send email</MenuItem>
          <MenuItem>Schedule interview</MenuItem>
          <MenuItem>Add note</MenuItem>
          <MenuSeparator />
          <MenuItem>Move to stage...</MenuItem>
          <MenuSeparator />
          <MenuItem destructive>Reject candidate</MenuItem>
        </MenuContent>
      </Menu>
    </div>
  ),
};
