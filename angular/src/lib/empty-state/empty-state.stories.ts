import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { LucideAngularModule, Users, Briefcase, Search } from 'lucide-angular';
import { LuiEmptyStateComponent } from './empty-state.component';
import { LuiButtonDirective } from '../button/button.component';

const meta: Meta<LuiEmptyStateComponent> = {
  title: 'Data/EmptyState',
  component: LuiEmptyStateComponent,
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [LuiButtonDirective, LucideAngularModule.pick({ Users, Briefcase, Search })],
    }),
  ],
};
export default meta;
type Story = StoryObj<LuiEmptyStateComponent>;

export const NoCandidates: Story = {
  render: () => ({
    template: `
      <lui-empty-state
        title="No candidates"
        description="You don't have any candidates in the pipeline yet. Add your first candidate or publish a job posting."
      >
        <lucide-icon icon [img]="Users" [size]="28" />
        <button lui-button>Add candidate</button>
      </lui-empty-state>
    `,
    props: { Users },
  }),
};

export const NoJobs: Story = {
  render: () => ({
    template: `
      <lui-empty-state
        title="No positions"
        description="Create your first position to start recruiting."
      >
        <lucide-icon icon [img]="Briefcase" [size]="28" />
        <button lui-button>Create position</button>
      </lui-empty-state>
    `,
    props: { Briefcase },
  }),
};

export const NoResults: Story = {
  render: () => ({
    template: `
      <lui-empty-state
        title="No results"
        description="No candidates matching the criteria were found. Try changing the filters."
      >
        <lucide-icon icon [img]="Search" [size]="28" />
        <button lui-button variant="outline">Clear filters</button>
      </lui-empty-state>
    `,
    props: { Search },
  }),
};
