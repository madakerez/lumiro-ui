import type { Meta, StoryObj } from '@storybook/react';
import { Timeline, TimelineItem, TimelineTitle, TimelineTime, TimelineDescription } from './timeline';

const meta: Meta<typeof Timeline> = {
  title: 'DataDisplay/Timeline',
  component: Timeline,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof Timeline>;

export const CandidateActivity: Story = {
  render: () => (
    <Timeline style={{ maxWidth: 500 }}>
      <TimelineItem variant="success">
        <TimelineTitle>Moved to "Interview" stage</TimelineTitle>
        <TimelineTime>Today, 14:30</TimelineTime>
      </TimelineItem>
      <TimelineItem variant="info">
        <TimelineTitle>Scorecard completed by Anna K.</TimelineTitle>
        <TimelineTime>Today, 11:15</TimelineTime>
        <TimelineDescription>
          Rating: 4/5 - "Strong technical skills, good communication"
        </TimelineDescription>
      </TimelineItem>
      <TimelineItem>
        <TimelineTitle>Interview scheduled</TimelineTitle>
        <TimelineTime>Yesterday, 16:00</TimelineTime>
        <TimelineDescription>
          Technical interview - 60 min with Jan Nowak and Marta W.
        </TimelineDescription>
      </TimelineItem>
      <TimelineItem variant="warning">
        <TimelineTitle>Email sent - interview invitation</TimelineTitle>
        <TimelineTime>2 days ago</TimelineTime>
      </TimelineItem>
      <TimelineItem>
        <TimelineTitle>Application received</TimelineTitle>
        <TimelineTime>5 days ago</TimelineTime>
        <TimelineDescription>
          Source: LinkedIn - Senior Frontend Developer
        </TimelineDescription>
      </TimelineItem>
    </Timeline>
  ),
};
