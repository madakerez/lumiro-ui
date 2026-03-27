import type { Meta, StoryObj } from '@storybook/react';
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetBody,
  SheetFooter,
  SheetClose,
} from './sheet';
import { Button } from '../button';
import { Input } from '../input';
import { Label } from '../label';

const meta: Meta = {
  title: 'Interactive/Sheet',
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj;

export const Right: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button>Candidate Detail</Button>
      </SheetTrigger>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Anna Kowalczyk</SheetTitle>
          <SheetDescription>
            Senior Frontend Developer - Interview stage
          </SheetDescription>
        </SheetHeader>
        <SheetBody>
          <div
            style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
          >
            <div
              style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}
            >
              <Label>Email</Label>
              <Input value="anna@example.com" readOnly />
            </div>
            <div
              style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}
            >
              <Label>Phone</Label>
              <Input value="+48 123 456 789" readOnly />
            </div>
            <div
              style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}
            >
              <Label>Notes</Label>
              <p style={{ fontSize: '14px', color: 'var(--lui-fg-secondary)' }}>
                Strong technical skills, good communication.
              </p>
            </div>
          </div>
        </SheetBody>
        <SheetFooter>
          <SheetClose asChild>
            <Button variant="outline">Close</Button>
          </SheetClose>
          <Button>Move to Offer</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ),
};

export const Left: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Open Left</Button>
      </SheetTrigger>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle>Navigation</SheetTitle>
          <SheetDescription>Browse sections</SheetDescription>
        </SheetHeader>
        <SheetBody>
          <div
            style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}
          >
            <Button variant="ghost">Dashboard</Button>
            <Button variant="ghost">Candidates</Button>
            <Button variant="ghost">Jobs</Button>
            <Button variant="ghost">Settings</Button>
          </div>
        </SheetBody>
      </SheetContent>
    </Sheet>
  ),
};
