import type { Meta, StoryObj } from '@storybook/react';
import { Breadcrumb, BreadcrumbItem, BreadcrumbSeparator } from './breadcrumb';

const meta: Meta<typeof Breadcrumb> = {
  title: 'Composites/Breadcrumb',
  component: Breadcrumb,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof Breadcrumb>;

export const Default: Story = {
  render: () => (
    <Breadcrumb>
      <BreadcrumbItem><a href="#">Dashboard</a></BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem><a href="#">Jobs</a></BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem active>Senior Frontend Developer</BreadcrumbItem>
    </Breadcrumb>
  ),
};

export const TwoLevels: Story = {
  render: () => (
    <Breadcrumb>
      <BreadcrumbItem><a href="#">Candidates</a></BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem active>Anna Kowalczyk</BreadcrumbItem>
    </Breadcrumb>
  ),
};
