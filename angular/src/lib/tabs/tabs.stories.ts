import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { LuiTabsImports } from './tabs.component';

const meta: Meta = {
  title: 'Composites/Tabs',
  decorators: [moduleMetadata({ imports: [...LuiTabsImports] })],
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => ({
    template: `
      <div brnTabs="candidates" style="max-width: 500px;">
        <div brnTabsList>
          <button [brnTabsTrigger]="'candidates'">Candidates</button>
          <button [brnTabsTrigger]="'pipeline'">Pipeline</button>
          <button [brnTabsTrigger]="'settings'">Settings</button>
        </div>
        <div [brnTabsContent]="'candidates'">
          <p>List of all candidates for this position.</p>
        </div>
        <div [brnTabsContent]="'pipeline'">
          <p>Pipeline configuration and stage management.</p>
        </div>
        <div [brnTabsContent]="'settings'">
          <p>Job posting settings and integrations.</p>
        </div>
      </div>
    `,
  }),
};

export const CandidateProfile: Story = {
  render: () => ({
    template: `
      <div brnTabs="overview" style="max-width: 600px;">
        <div brnTabsList>
          <button [brnTabsTrigger]="'overview'">Overview</button>
          <button [brnTabsTrigger]="'timeline'">Timeline</button>
          <button [brnTabsTrigger]="'scorecards'">Scorecards</button>
          <button [brnTabsTrigger]="'files'">Files</button>
        </div>
        <div [brnTabsContent]="'overview'">
          <p>Candidate profile, contact details, and application summary.</p>
        </div>
        <div [brnTabsContent]="'timeline'">
          <p>All interactions: emails, notes, stage changes, feedback.</p>
        </div>
        <div [brnTabsContent]="'scorecards'">
          <p>Interview scorecards and evaluations from the team.</p>
        </div>
        <div [brnTabsContent]="'files'">
          <p>CV, cover letter, and other uploaded documents.</p>
        </div>
      </div>
    `,
  }),
};
