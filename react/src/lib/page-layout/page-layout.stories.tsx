import type { Meta, StoryObj } from '@storybook/react';
import { PageHeader, PageTitle, PageDescription } from './page-layout';
import { Button } from '../button';

const meta: Meta = {
  title: 'Layout/PageLayout',
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <PageHeader
      breadcrumb={
        <nav style={{ fontSize: '14px', color: 'var(--lui-fg-muted)' }}>
          <a href="#" style={{ color: 'var(--lui-fg-muted)' }}>
            Jobs
          </a>{' '}
          / Senior Frontend Developer
        </nav>
      }
      title={<PageTitle>Senior Frontend Developer</PageTitle>}
      description={
        <PageDescription>
          Warsaw - Full-time - Engineering
        </PageDescription>
      }
      actions={
        <>
          <Button>Add candidate</Button>
          <Button variant="outline">Edit</Button>
        </>
      }
    />
  ),
  decorators: [
    (Story) => (
      <div style={{ maxWidth: '800px' }}>
        <Story />
      </div>
    ),
  ],
};

export const Simple: Story = {
  render: () => (
    <PageHeader
      title={<PageTitle>Dashboard</PageTitle>}
      description={
        <PageDescription>
          Recruitment activity summary
        </PageDescription>
      }
    />
  ),
  decorators: [
    (Story) => (
      <div style={{ maxWidth: '800px' }}>
        <Story />
      </div>
    ),
  ],
};
