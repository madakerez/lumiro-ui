import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { LuiAccordionImports } from './accordion.component';

const meta: Meta = {
  title: 'Composites/Accordion',
  decorators: [moduleMetadata({ imports: [...LuiAccordionImports] })],
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => ({
    template: `
      <div brnAccordion type="single" style="max-width: 500px;">
        <div brnAccordionItem>
          <h3 style="margin:0;"><button brnAccordionTrigger>How to configure a pipeline?</button></h3>
          <brn-accordion-content>
            <p>You can configure the pipeline in the job settings. Add, remove, or reorder recruitment stages.</p>
          </brn-accordion-content>
        </div>
        <div brnAccordionItem>
          <h3 style="margin:0;"><button brnAccordionTrigger>What are scorecards?</button></h3>
          <brn-accordion-content>
            <p>Scorecards are structured candidate evaluation forms. Each hiring team member fills out a scorecard after an interview.</p>
          </brn-accordion-content>
        </div>
        <div brnAccordionItem>
          <h3 style="margin:0;"><button brnAccordionTrigger>What are the system roles?</button></h3>
          <brn-accordion-content>
            <p>The system supports 5 roles: Owner, Admin, Recruiter, Hiring Manager, and Viewer.</p>
          </brn-accordion-content>
        </div>
      </div>
    `,
  }),
};

export const Multiple: Story = {
  render: () => ({
    template: `
      <div brnAccordion type="multiple" style="max-width: 500px;">
        <div brnAccordionItem [isOpened]="true">
          <h3 style="margin:0;"><button brnAccordionTrigger>Candidate information</button></h3>
          <brn-accordion-content>
            <p>Basic contact details, CV, and application source.</p>
          </brn-accordion-content>
        </div>
        <div brnAccordionItem>
          <h3 style="margin:0;"><button brnAccordionTrigger>Activity history</button></h3>
          <brn-accordion-content>
            <p>Timeline with emails, notes, status changes, and feedback.</p>
          </brn-accordion-content>
        </div>
        <div brnAccordionItem>
          <h3 style="margin:0;"><button brnAccordionTrigger>Evaluations and scorecards</button></h3>
          <brn-accordion-content>
            <p>Scorecards filled out by hiring team members.</p>
          </brn-accordion-content>
        </div>
      </div>
    `,
  }),
};
