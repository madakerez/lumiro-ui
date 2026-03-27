import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import {
  LuiTimelineComponent, LuiTimelineItemComponent,
  LuiTimelineTitleComponent, LuiTimelineTimeComponent, LuiTimelineDescriptionComponent,
} from './timeline.component';

const meta: Meta = {
  title: 'Data/Timeline',
  decorators: [
    moduleMetadata({
      imports: [
        LuiTimelineComponent, LuiTimelineItemComponent,
        LuiTimelineTitleComponent, LuiTimelineTimeComponent, LuiTimelineDescriptionComponent,
      ],
    }),
  ],
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj;

export const CandidateActivity: Story = {
  render: () => ({
    template: `
      <lui-timeline style="max-width: 500px;">
        <lui-timeline-item variant="success">
          <lui-timeline-title>Moved to "Interview" stage</lui-timeline-title>
          <lui-timeline-time>Today, 14:30</lui-timeline-time>
        </lui-timeline-item>
        <lui-timeline-item variant="info">
          <lui-timeline-title>Scorecard completed by Anna K.</lui-timeline-title>
          <lui-timeline-time>Today, 11:15</lui-timeline-time>
          <lui-timeline-description>Rating: 4/5 - "Strong technical skills, good communication"</lui-timeline-description>
        </lui-timeline-item>
        <lui-timeline-item>
          <lui-timeline-title>Interview scheduled</lui-timeline-title>
          <lui-timeline-time>Yesterday, 16:00</lui-timeline-time>
          <lui-timeline-description>Technical interview - 60 min with Jan Nowak and Marta W.</lui-timeline-description>
        </lui-timeline-item>
        <lui-timeline-item variant="warning">
          <lui-timeline-title>Email sent - interview invitation</lui-timeline-title>
          <lui-timeline-time>2 days ago</lui-timeline-time>
        </lui-timeline-item>
        <lui-timeline-item>
          <lui-timeline-title>Application received</lui-timeline-title>
          <lui-timeline-time>5 days ago</lui-timeline-time>
          <lui-timeline-description>Source: LinkedIn - Senior Frontend Developer</lui-timeline-description>
        </lui-timeline-item>
      </lui-timeline>
    `,
  }),
};
