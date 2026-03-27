import type { Meta, StoryObj } from '@storybook/react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './card';

const meta: Meta<typeof Card> = {
  title: 'Composites/Card',
  component: Card,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {
  render: () => (
    <Card style={{ maxWidth: 400 }}>
      <CardHeader>
        <CardTitle>Card Title</CardTitle>
        <CardDescription>A brief description of the card content.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Card content goes here. This is a basic card component.</p>
      </CardContent>
    </Card>
  ),
};

export const WithFooter: Story = {
  render: () => (
    <Card style={{ maxWidth: 400 }}>
      <CardHeader>
        <CardTitle>Pipeline Stage</CardTitle>
        <CardDescription>Configure the stages of your recruitment pipeline.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>You can add, remove, and reorder stages to match your hiring process.</p>
      </CardContent>
      <CardFooter>
        <button style={{ padding: '8px 16px', cursor: 'pointer' }}>Save Changes</button>
      </CardFooter>
    </Card>
  ),
};
