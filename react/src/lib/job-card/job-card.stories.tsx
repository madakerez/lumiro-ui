import type { Meta, StoryObj } from '@storybook/react';
import { JobCard, type JobCardData } from './job-card';

const meta: Meta<typeof JobCard> = {
  title: 'ATS/JobCard',
  component: JobCard,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof JobCard>;

const frontend: JobCardData = {
  title: 'Senior Frontend Developer',
  department: 'Engineering',
  location: 'Warsaw',
  type: 'Full-time',
  candidateCount: 24,
  status: 'active',
  postedDate: '5 days ago',
};

const designer: JobCardData = {
  title: 'Product Designer',
  department: 'Design',
  location: 'Remote',
  type: 'Full-time',
  candidateCount: 8,
  status: 'active',
  postedDate: '2 weeks ago',
};

const draft: JobCardData = {
  title: 'Backend Engineer',
  department: 'Engineering',
  location: 'Cracow',
  type: 'Full-time',
  candidateCount: 0,
  status: 'draft',
};

const closed: JobCardData = {
  title: 'DevOps Engineer',
  department: 'Infrastructure',
  location: 'Remote',
  candidateCount: 42,
  status: 'closed',
  postedDate: '3 months ago',
};

export const Active: Story = {
  args: { job: frontend },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: '400px' }}>
        <Story />
      </div>
    ),
  ],
};

export const Draft: Story = {
  args: { job: draft },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: '400px' }}>
        <Story />
      </div>
    ),
  ],
};

export const Grid: Story = {
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
        gap: '16px',
        maxWidth: '900px',
      }}
    >
      <JobCard job={frontend} />
      <JobCard job={designer} />
      <JobCard job={draft} />
      <JobCard job={closed} />
    </div>
  ),
};
