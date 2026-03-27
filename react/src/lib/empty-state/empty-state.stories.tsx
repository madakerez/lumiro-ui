import type { Meta, StoryObj } from '@storybook/react';
import { Users, Briefcase, Search } from 'lucide-react';
import { EmptyState } from './empty-state';
import { Button } from '../button/button';
import { Icon } from '../icon/icon';

const meta: Meta<typeof EmptyState> = {
  title: 'DataDisplay/EmptyState',
  component: EmptyState,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof EmptyState>;

export const NoCandidates: Story = {
  render: () => (
    <EmptyState
      title="No candidates"
      description="You don't have any candidates in the pipeline yet. Add your first candidate or publish a job posting."
      icon={<Users size={28} />}
      action={<Button>Add candidate</Button>}
    />
  ),
};

export const NoJobs: Story = {
  render: () => (
    <EmptyState
      title="No positions"
      description="Create your first position to start recruiting."
      icon={<Briefcase size={28} />}
      action={<Button>Create position</Button>}
    />
  ),
};

export const NoResults: Story = {
  render: () => (
    <EmptyState
      title="No results"
      description="No candidates matching the criteria were found. Try changing the filters."
      icon={<Search size={28} />}
      action={<Button variant="outline">Clear filters</Button>}
    />
  ),
};
