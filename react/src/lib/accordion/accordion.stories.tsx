import type { Meta, StoryObj } from '@storybook/react';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from './accordion';

const meta: Meta<typeof Accordion> = {
  title: 'Composites/Accordion',
  component: Accordion,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof Accordion>;

export const Default: Story = {
  render: () => (
    <Accordion type="single" collapsible style={{ maxWidth: 500 }}>
      <AccordionItem value="pipeline">
        <AccordionTrigger>How do I configure the pipeline?</AccordionTrigger>
        <AccordionContent>
          <p>You can configure the pipeline in the job settings. Add, remove, or reorder recruitment stages.</p>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="scorecards">
        <AccordionTrigger>What are scorecards?</AccordionTrigger>
        <AccordionContent>
          <p>Scorecards are structured candidate evaluation forms. Each hiring team member fills out a scorecard after an interview.</p>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="roles">
        <AccordionTrigger>What are the system roles?</AccordionTrigger>
        <AccordionContent>
          <p>The system supports 5 roles: Owner, Admin, Recruiter, Hiring Manager, and Viewer.</p>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
};

export const Multiple: Story = {
  render: () => (
    <Accordion type="multiple" defaultValue={['info']} style={{ maxWidth: 500 }}>
      <AccordionItem value="info">
        <AccordionTrigger>Candidate information</AccordionTrigger>
        <AccordionContent>
          <p>Basic contact details, resume, and application source.</p>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="activity">
        <AccordionTrigger>Activity history</AccordionTrigger>
        <AccordionContent>
          <p>Timeline with emails, notes, status changes, and feedback.</p>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="scorecards">
        <AccordionTrigger>Ratings and scorecards</AccordionTrigger>
        <AccordionContent>
          <p>Scorecards completed by hiring team members.</p>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
};
