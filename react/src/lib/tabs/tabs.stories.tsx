import type { Meta, StoryObj } from '@storybook/react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from './tabs';

const meta: Meta<typeof Tabs> = {
  title: 'Composites/Tabs',
  component: Tabs,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof Tabs>;

export const Default: Story = {
  render: () => (
    <Tabs defaultValue="candidates" style={{ maxWidth: 500 }}>
      <TabsList>
        <TabsTrigger value="candidates">Candidates</TabsTrigger>
        <TabsTrigger value="pipeline">Pipeline</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="candidates">
        <p>List of all candidates for this position.</p>
      </TabsContent>
      <TabsContent value="pipeline">
        <p>Pipeline configuration and stage management.</p>
      </TabsContent>
      <TabsContent value="settings">
        <p>Job posting settings and integrations.</p>
      </TabsContent>
    </Tabs>
  ),
};

export const CandidateProfile: Story = {
  render: () => (
    <Tabs defaultValue="overview" style={{ maxWidth: 600 }}>
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="timeline">Timeline</TabsTrigger>
        <TabsTrigger value="scorecards">Scorecards</TabsTrigger>
        <TabsTrigger value="files">Files</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">
        <p>Candidate profile, contact details, and application summary.</p>
      </TabsContent>
      <TabsContent value="timeline">
        <p>All interactions: emails, notes, stage changes, feedback.</p>
      </TabsContent>
      <TabsContent value="scorecards">
        <p>Interview scorecards and evaluations from the team.</p>
      </TabsContent>
      <TabsContent value="files">
        <p>CV, cover letter, and other uploaded documents.</p>
      </TabsContent>
    </Tabs>
  ),
};
