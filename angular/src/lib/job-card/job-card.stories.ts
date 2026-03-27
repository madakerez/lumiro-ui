import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { LuiJobCardComponent, JobCardData } from './job-card.component';
import { LuiBadgeComponent } from '../badge/badge.component';

const meta: Meta<LuiJobCardComponent> = {
  title: 'ATS/JobCard',
  component: LuiJobCardComponent,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [LuiBadgeComponent] })],
};
export default meta;
type Story = StoryObj<LuiJobCardComponent>;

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

export const Active: Story = {
  args: { job: frontend },
  render: args => ({
    props: args,
    template: `<lui-job-card [job]="job" style="max-width: 400px;" />`,
  }),
};

export const Draft: Story = {
  args: { job: draft },
  render: args => ({
    props: args,
    template: `<lui-job-card [job]="job" style="max-width: 400px;" />`,
  }),
};

export const Grid: Story = {
  render: () => ({
    template: `
      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 16px; max-width: 900px;">
        <lui-job-card [job]="frontend" />
        <lui-job-card [job]="designer" />
        <lui-job-card [job]="draft" />
        <lui-job-card [job]="closed" />
      </div>
    `,
    props: {
      frontend,
      designer,
      draft,
      closed: { title: 'DevOps Engineer', department: 'Infrastructure', location: 'Remote', candidateCount: 42, status: 'closed', postedDate: '3 months ago' } as JobCardData,
    },
  }),
};
